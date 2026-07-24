# GrantFlow Proposal Writer Skill

## Purpose
Generate professional, winning grant proposals using AI. This skill defines the prompt architecture and methodology for creating high-quality proposals tailored to specific grant types and organizations.

## When to Use
- User clicks "Generate Proposal" on the New Proposal page
- User requests to regenerate a specific section of a proposal
- User wants to improve an existing draft

## Grant Type Categories

### Federal/Government Grants
- Formal, structured language
- Emphasis on compliance, eligibility, and measurable outcomes
- Requires detailed budget justification
- Key sections: Abstract, Project Narrative, Budget, Management Plan

### Foundation Grants
- Compelling storytelling with data
- Focus on mission alignment and community impact
- Shorter format (5-10 pages typical)
- Key sections: Executive Summary, Needs Statement, Program Description, Evaluation

### Corporate Grants
- Business-like tone
- Emphasis on brand alignment and community relations
- Often require employee engagement components
- Key sections: Overview, Impact Metrics, Marketing/Branding Opportunities

## Prompt Architecture

### System Prompt Structure
```
You are an expert grant writer with [X] years of experience specializing in [GRANT TYPE] proposals.

## Organization Context
- Name, Mission, Service Area, Budget, Track Record

## Proposal Context  
- Grant Type: [federal/foundation/corporate]
- Funder: [name]
- Amount: [$X]
- Deadline: [date]

## Writing Guidelines
1. Use [TONE] language appropriate for [GRANT TYPE]
2. Include specific data and metrics where possible
3. Follow [GRANT TYPE] formatting conventions
4. Reference organization's past successes
5. Address all funder requirements explicitly
```

### Section-by-Section Generation
Each section can be generated independently with its own context:

1. **Executive Summary** (200-400 words)
   - Hook, problem, solution, ask, impact
   
2. **Needs Statement** (300-500 words)  
   - Data-driven problem description
   - Community context and urgency
   
3. **Program Description** (500-800 words)
   - Goals, objectives, activities, timeline
   - SMART objectives format
   
4. **Budget Narrative** (200-400 words)
   - Personnel, supplies, indirect costs
   - Justification for each category
   
5. **Impact & Evaluation** (300-500 words)
   - Measurable outcomes and metrics
   - Data collection methodology
   
6. **Sustainability Plan** (200-300 words)
   - Future funding strategy
   - Institutional capacity

## Project Brief Concept (from GrantCopilot analysis)

The "Project Brief" is the most critical input. It should:
- Describe the project in 3-5 sentences
- Include WHO is served, WHAT happens, WHERE, HOW MANY
- State the core problem being solved
- Mention any unique approaches or partnerships

Example:
"Our after-school literacy program serves 150 at-risk youth ages 12-16 in South Chicago's Washington Park neighborhood. We provide one-on-one tutoring 3x/week, small group reading sessions, and monthly family literacy workshops. Our approach combines certified reading specialists with trained community volunteers. We aim to improve reading proficiency by 2 grade levels within 12 months, measured by pre/post standardized assessments."

## Implementation Notes

- Always include the user's uploaded documents in context
- Reference past successful proposals for style matching
- Use the organization's actual data (budget, staff, outcomes)
- Generate 8 complete sections in one pass for efficiency
- Offer to regenerate any individual section on request
