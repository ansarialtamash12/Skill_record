# Skills Record: All-industry Skills Intelligence CRM (demo)
Next.js 14 (App Router) + Tailwind CSS. All data is mock (`lib/data.ts`); AI responses are simulated and labeled as such.

    npm install && npm run dev   # http://localhost:3000

Integration points (replace mocks): CV parsing + LLM (`CVStudio`), skill taxonomy + embeddings (`lib/data.ts`), job matching (`JobsView`), assistant (`Assistant`), DOCX export.

Upgrade: one universal CRM driven by `PROFILES` in `lib/data.ts` (8 occupations). Use the "Demo profile" switcher in the header. AI is simulated everywhere and labelled DEMO MODE. Add occupations by adding a profile entry (later: from an occupation taxonomy API).
