# Full-stack Analytics Dashboard
<img src="./public/summary.png" alt="Summary page" width="950" height="400">
<img src="./public/chart.png" alt="Summary page" width="950" height="375">

## Table of Contents
1. [Installation](#installation)
2. [Usage](#usage)
3. [Tech Stack](#tech-stack)
4. [License](#license)

## Installation
Clone this repository with the following command:
```
git clone https://github.com/logicalPanda2/analytics-dashboard-project.git
```

## Usage
**You need to have a MySQL server set up and running to run this project.**

Install the project's dependencies:
```
npm install
```

Configure the `.env` file in the root directory with your own database's details.

Run the backend seed script in `db/seeds/random.ts`

Then run:
```
npm run dev
```
Navigate to `localhost:3000` in your browser to open the page.

## Tech Stack

### Frontend
- React with Next.js
- Tailwind CSS
- Recharts.js

### Backend
- MySQL
- Node.js
- TypeScript

## License
This project is licensed under the <a href="./LICENSE.txt">MIT License</a>.