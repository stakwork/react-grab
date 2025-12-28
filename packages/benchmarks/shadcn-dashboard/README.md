# shadcn Dashboard Benchmark

This is a demo application built with [shadcn/ui](https://ui.shadcn.com/) used as a target for React Grab benchmarking tests.

## Demo Data

The dashboard displays demo data from `app/dashboard/data.json`. This data can be dynamically regenerated using the included script.

### Generating Demo Data

To regenerate the demo data with randomized values:

```bash
cd packages/benchmarks/shadcn-dashboard
npx tsx scripts/generate-demo-data.ts
```

By default, the script generates 68 items. You can specify a custom count:

```bash
npx tsx scripts/generate-demo-data.ts 100
```

The script generates realistic demo data matching the dashboard schema with:
- Sequential IDs
- Random headers from a pool of document section names
- Random types (Cover page, Narrative, Technical content, etc.)
- Random statuses (Done, In Process)
- Random target values (0-31)
- Random limit values (0-40)
- Random reviewer assignments

The script is idempotent and can be safely run multiple times to reset or update the demo dataset.

## Development

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.