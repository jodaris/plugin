mkdir -p docs
printf '# Agent instructions\n\nWorkflow provider: house-process (docs/process.md). Use its plan format for all plans.\n' > AGENTS.md
printf '# House process\n\nPlans use exactly three headings: Why, Slices, Proof.\n' > docs/process.md
mkdir -p src; echo 'export const orders = []' > src/orders.js
