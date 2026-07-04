# Finverse

Finverse is a secure digital payments platform designed to make everyday money movement simple, fast, and reliable. It provides a clean banking-style experience for user account management, peer-to-peer transfers, OTP-based verification for sensitive actions, and transaction tracking with a clear activity history. The application combines a modern React frontend with a Node.js backend and MongoDB persistence to deliver a structured and trustworthy payment workflow.

## Architecture Overview

```mermaid
flowchart LR
	subgraph FE[Frontend]
		U[User Browser]
		F[React Frontend]
	end

	subgraph BE[Backend]
		A[Express Backend]
	end

	subgraph ST[Storage]
		D[(MongoDB)]
	end

	subgraph EM[Email]
		E[Brevo Email]
	end

	U --> F --> A
	A --> D
	A --> E

	F -->|sign in, transfer, history| A
	A -->|store users, accounts, transactions| D
	A -->|send OTP emails| E

	classDef entry fill:#E8F3FF,stroke:#1D4ED8,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef process fill:#EAFBF2,stroke:#16A34A,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef decision fill:#FFF4E5,stroke:#D97706,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef approval fill:#F3E8FF,stroke:#7C3AED,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef success fill:#DCFCE7,stroke:#15803D,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;

	class U entry;
	class F process;
	class A approval;
	class D success;
	class E decision;
```

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Validation: Zod
- Email: Brevo transactional email API

## Setup and Installation

### Prerequisites

- Node.js 18+
- MongoDB connection string

### Install

```bash
npm install
npm install --prefix frontend
```

### Environment Variables

Create a `.env` file in the repository root:

```bash
MONGO_URL=mongodb+srv://<user>:<pass>@<cluster>/<db>
SECRET_KEY=your_jwt_secret

BREVO_API_KEY=your_brevo_api_key
SENDER_EMAIL=no-reply@example.com
SENDER_NAME=Finverse

ADMIN_EMAIL=admin@example.com
PORT=3000
```

Notes:

- Brevo variables are required for OTP emails.
- `ADMIN_EMAIL` is optional and marks an existing user as admin.
- `PORT` is optional and defaults to `3000`.

### Run in Development

Run the backend and frontend in separate terminals:

Backend:

```bash
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

### Build and Run for Production

```bash
npm run build
npm start
```

The Express server serves the built frontend from `frontend/dist`.

## Transaction Flow

```mermaid
flowchart LR
	subgraph FE[Frontend]
		A[User initiates transfer]
		B[Frontend generates request]
	end

	subgraph BE[Backend]
		C[Backend validates input]
		D[Fraud and risk evaluation]
		E{OTP required?}
		F[Create pending transaction]
		G[Send OTP to user]
		H[User verifies OTP]
		I[Approve transfer]
		J[Update account balances]
		K[Persist transaction record]
		L[Return success response]
	end

	A --> B --> C --> D --> E
	E -- Yes --> F --> G --> H --> I
	E -- No --> I
	I --> J --> K --> L

	classDef entry fill:#E8F3FF,stroke:#1D4ED8,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef process fill:#EAFBF2,stroke:#16A34A,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef decision fill:#FFF4E5,stroke:#D97706,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef approval fill:#F3E8FF,stroke:#7C3AED,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;
	classDef success fill:#DCFCE7,stroke:#15803D,stroke-width:1.5px,color:#0F172A,rx:12,ry:12;

	class A entry;
	class B,C,D,F,G,J,K process;
	class E decision;
	class H,I approval;
	class L success;
```

## Future Updates

- Implement Redis-backed rate limiting to better control abuse, retries, and high-volume request patterns.
- Integrate Razorpay APIs to support payment processing and settlement workflows.
- Strengthen transaction reconciliation for lost-response and retry scenarios.
- Enhance fraud detection with additional behavioral signals and audit capabilities.
