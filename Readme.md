# Kompa Karaoke Agent

## Current v1 milestone
- Accepts one local song file path
- Runs from the terminal
- Uses a TypeScript workflow
- Produces one subtitle artifact in `output/song.lrc`
- Output includes Kreyòl + English
- English support is mandatory for diaspora language learning use

## Current architecture
- `src/index.ts` = entry point
- `src/workflows/` = orchestration
- `src/tools/` = focused operations
- `src/types/` = structured data contracts
- `src/services/` = future integration boundaries

## Next targets
1. Replace fake transcription with local Whisper
2. Keep translation as a separate seam
3. Add richer subtitle output later, likely `.ass`
4. Preserve bilingual Kreyòl + English output as a core requirement
