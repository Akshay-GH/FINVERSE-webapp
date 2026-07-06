const THRESHOLDS = {
  largeTransaction: 10000,
  highFrequencyCount: 5,
  highFrequencyWindowMinutes: 10,
  dailyLimit: 50000,
  minimumApprovedHistory: 5,
};

// Weights chosen by judgment, ceiling preserved from original flat-weight system,
// cutoff unchanged pending real-data calibration.
const BUCKETS = {
  largeTransaction: [
    { maxRatio: 1.5, weight: 0 },
    { maxRatio: 3, weight: 10 },
    { maxRatio: 5, weight: 18 },
    { maxRatio: 8, weight: 22 },
    { maxRatio: Infinity, weight: 25 },
  ],
  highFrequency: [
    { maxCount: 5, weight: 0 },
    { maxCount: 10, weight: 8 },
    { maxCount: 15, weight: 14 },
    { maxCount: 20, weight: 18 },
    { maxCount: Infinity, weight: 20 },
  ],
  newDevice: {
    known: 0,
    seenOnce: 8,
    neverSeen: 15,
  },
  suspiciousTiming: {
    outsideNight: 0,
    edgeNight: 4,
    coreNight: 10,
  },
  dailyLimit: [
    { maxRatio: 1.5, weight: 0 },
    { maxRatio: 3, weight: 12 },
    { maxRatio: 5, weight: 20 },
    { maxRatio: 8, weight: 26 },
    { maxRatio: Infinity, weight: 30 },
  ],
};

function getDecision(score) {
  if (score >= 40) return "require_otp";
  return "approve";
}

function getRatioBucketWeight(ratio, buckets) {
  return buckets.find((bucket) => ratio < bucket.maxRatio)?.weight || 0;
}

function getHighFrequencyWeight(recentTransferCount) {
  return (
    BUCKETS.highFrequency.find(
      (bucket) => recentTransferCount <= bucket.maxCount,
    )?.weight || 0
  );
}

function getDeviceWeight(deviceUseCount) {
  if (deviceUseCount >= 3) return BUCKETS.newDevice.known;
  if (deviceUseCount > 0) return BUCKETS.newDevice.seenOnce;
  return BUCKETS.newDevice.neverSeen;
}

function getSuspiciousTimingWeight(currentHour) {
  if (currentHour >= 0 && currentHour < 4) {
    return BUCKETS.suspiciousTiming.coreNight;
  }

  if (currentHour >= 22 || (currentHour >= 4 && currentHour < 6)) {
    return BUCKETS.suspiciousTiming.edgeNight;
  }

  return BUCKETS.suspiciousTiming.outsideNight;
}

function hasMinimumHistory(approvedTransactionCountLast30Days) {
  return approvedTransactionCountLast30Days >= THRESHOLDS.minimumApprovedHistory;
}

export function evaluateFraudRisk({
  amount,
  isNewDevice,
  deviceUseCount,
  recentTransferCount,
  dailyTotalAfter,
  currentHour,
  approvedTransactionCountLast30Days = 0,
  averageApprovedTransferAmountLast30Days = 0,
  averageDailySpendLast30Days = 0,
}) {
  const flags = [];
  let score = 0;
  const useRatioBaselines = hasMinimumHistory(
    approvedTransactionCountLast30Days,
  );

  const largeTransactionWeight = useRatioBaselines
    ? getRatioBucketWeight(
        amount / averageApprovedTransferAmountLast30Days,
        BUCKETS.largeTransaction,
      )
    : amount > THRESHOLDS.largeTransaction
      ? 25
      : 0;
  if (largeTransactionWeight > 0) {
    score += largeTransactionWeight;
    flags.push("large_transaction");
  }

  const highFrequencyWeight = getHighFrequencyWeight(recentTransferCount);
  if (highFrequencyWeight > 0) {
    score += highFrequencyWeight;
    flags.push("high_frequency");
  }

  const resolvedDeviceUseCount =
    typeof deviceUseCount === "number" ? deviceUseCount : isNewDevice ? 0 : 3;
  const newDeviceWeight = getDeviceWeight(resolvedDeviceUseCount);
  if (newDeviceWeight > 0) {
    score += newDeviceWeight;
    flags.push("new_device");
  }

  const suspiciousTimingWeight = getSuspiciousTimingWeight(currentHour);
  if (suspiciousTimingWeight > 0) {
    score += suspiciousTimingWeight;
    flags.push("suspicious_time");
  }

  const dailyLimitWeight = useRatioBaselines
    ? getRatioBucketWeight(
        dailyTotalAfter / averageDailySpendLast30Days,
        BUCKETS.dailyLimit,
      )
    : dailyTotalAfter > THRESHOLDS.dailyLimit
      ? 30
      : 0;
  if (dailyLimitWeight > 0) {
    score += dailyLimitWeight;
    flags.push("daily_limit_exceeded");
  }

  return {
    riskScore: score,
    fraudFlags: flags,
    decision: getDecision(score),
  };
}

export { BUCKETS, THRESHOLDS };
