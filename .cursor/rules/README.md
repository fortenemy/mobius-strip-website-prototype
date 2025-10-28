# Cursor Rules Directory

This directory contains rules and guidelines for AI agents working with this codebase.

## Files

### `figma_design_system.mdc`

**Purpose**: Comprehensive design system documentation for integrating Figma designs using the Model Context Protocol.

**Audience**: AI agents (Cursor, Claude, etc.)

**Language**: English (primary)

**Contents**:
- Token definitions (colors, typography, spacing, etc.)
- Component library architecture
- Framework and library specifications
- Asset management guidelines
- Icon system documentation
- Styling approach and methodologies
- Project structure
- Figma integration guidelines

## Usage Instructions

### For AI Agents

**✅ DO**:
- Use `figma_design_system.mdc` as the authoritative source for design system rules
- Follow all patterns and conventions specified in the documentation
- Reference this file when implementing Figma designs
- Maintain consistency with existing component architecture
- Add new tokens following the documented structure

**❌ DON'T**:
- Modify Polish translation files in `figma_PL/` directory
- Deviate from established patterns without good reason
- Hardcode values that should use design tokens
- Create components that don't follow the documented architecture

### For Human Developers

- This directory is primarily for AI agent configuration
- For human-readable Polish translation, see `figma_PL/figma_design_system_PL.md`
- Both versions contain the same information in different languages

## File Structure

```
.cursor/
└── rules/
    ├── README.md                    # This file
    └── figma_design_system.mdc      # Design system rules (English, for AI)
```

## Related Files

- **Polish Translation**: `figma_PL/figma_design_system_PL.md` (educational purposes only)
- **Polish README**: `figma_PL/README.md` (explains Polish documentation)

## Maintenance

When updating design system rules:

1. Update the English version: `.cursor/rules/figma_design_system.mdc`
2. Update the Polish translation: `figma_PL/figma_design_system_PL.md`
3. Keep both versions in sync
4. Update version numbers and dates in both files

## Version Information

- **Current Version**: 1.0.0
- **Last Updated**: 2025-10-28
- **Maintained by**: AI Agents (Cursor)

## Questions?

For questions about this documentation structure:
- Check the design system files themselves
- Refer to the main project README
- Consult the development team

