/* Auto-converted from the previous BoundaryLab bank, with verified primary-source citations. */
import type { Question, Resource } from '../types';

export const LEGACY_QUESTIONS: Question[] = [
  {
    "id": "q1",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "In a triangle with sides a=10, b=12, and angle A=45°, find angle B using the Law of Sines.",
    "explanation": "Using a/sinA = b/sinB => sinB = 12 × sin(45) / 10 = 0.8485. B ≈ 58.1°.",
    "hint": "Apply a/sinA = b/sinB.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Sines); Ghilani & Wolf, Elementary Surveying (15th ed., Appendix A)",
    "choices": [
      {
        "id": "q1c1",
        "choiceKey": "A",
        "text": "58.1°",
        "isCorrect": true
      },
      {
        "id": "q1c2",
        "choiceKey": "B",
        "text": "45.0°",
        "isCorrect": false
      },
      {
        "id": "q1c3",
        "choiceKey": "C",
        "text": "32.4°",
        "isCorrect": false
      },
      {
        "id": "q1c4",
        "choiceKey": "D",
        "text": "65.2°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c1"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Sines); Ghilani & Wolf, Elementary Surveying (15th ed., Appendix A)",
      "steps": [
        "Apply a/sinA = b/sinB.",
        "Using a/sinA = b/sinB => sinB = 12 × sin(45) / 10 = 0.8485. B ≈ 58.1°.",
        "Check: Apply a/sinA = b/sinB."
      ],
      "trap": "A common miss is choosing “45.0°” or “32.4°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “45.0°” or “32.4°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Sines); Ghilani & Wolf, Elementary Surveying (15th ed., Appendix A)"
  },
  {
    "id": "q4",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "fill",
    "prompt": "Convert an azimuth of 135° to a bearing format (e.g., S 45 E).",
    "explanation": "In the SE quadrant (90-180), Bearing = S (180 - Az) E. 180 - 135 = 45. Result: S 45 E.",
    "hint": "135° is in the SE quadrant.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "q4c1",
        "choiceKey": "Ans",
        "text": "S 45 E",
        "isCorrect": true
      }
    ],
    "conceptIds": [
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "135° is in the SE quadrant.",
        "In the SE quadrant (90-180), Bearing = S (180 - Az) E. 180 - 135 = 45. Result: S 45 E.",
        "Write the answer in the form the prompt asks for. Check: 135° is in the SE quadrant."
      ],
      "trap": "Writing the right numbers in the wrong form — quadrant, units, or rounding — is the usual miss."
    },
    "trapNote": "Writing the right numbers in the wrong form — quadrant, units, or rounding — is the usual miss.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "MA01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Area of triangle with base 8 ft and height 5 ft?",
    "explanation": "Area = 1/2 bh = 1/2 × 8 × 5 = 20 sq ft.",
    "hint": "Use 1/2 bh.",
    "source": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)",
    "choices": [
      {
        "id": "ma01a",
        "choiceKey": "A",
        "text": "20 sq ft",
        "isCorrect": true
      },
      {
        "id": "ma01b",
        "choiceKey": "B",
        "text": "40 sq ft",
        "isCorrect": false
      },
      {
        "id": "ma01c",
        "choiceKey": "C",
        "text": "13 sq ft",
        "isCorrect": false
      },
      {
        "id": "ma01d",
        "choiceKey": "D",
        "text": "16 sq ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)",
      "steps": [
        "Use 1/2 bh.",
        "Area = 1/2 bh = 1/2 × 8 × 5 = 20 sq ft.",
        "Check: Use 1/2 bh."
      ],
      "trap": "A common miss is choosing “40 sq ft” or “13 sq ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “40 sq ft” or “13 sq ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)"
  },
  {
    "id": "MA02",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert 90° to radians.",
    "explanation": "Radians = degrees × π/180 = 90 × π/180 = π/2.",
    "hint": "Multiply by π/180.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)",
    "choices": [
      {
        "id": "ma02a",
        "choiceKey": "A",
        "text": "π",
        "isCorrect": false
      },
      {
        "id": "ma02b",
        "choiceKey": "B",
        "text": "π/2",
        "isCorrect": true
      },
      {
        "id": "ma02c",
        "choiceKey": "C",
        "text": "π/4",
        "isCorrect": false
      },
      {
        "id": "ma02d",
        "choiceKey": "D",
        "text": "2π",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)",
      "steps": [
        "Multiply by π/180.",
        "Radians = degrees × π/180 = 90 × π/180 = π/2.",
        "Check: Multiply by π/180."
      ],
      "trap": "A common miss is choosing “π” or “π/4” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “π” or “π/4” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)"
  },
  {
    "id": "MA03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Using Law of Cosines, find c if a=3, b=4, C=90°.",
    "explanation": "c² = 9+16 = 25 → c = 5.",
    "hint": "cos90° = 0.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
    "choices": [
      {
        "id": "ma03a",
        "choiceKey": "A",
        "text": "5",
        "isCorrect": true
      },
      {
        "id": "ma03b",
        "choiceKey": "B",
        "text": "6",
        "isCorrect": false
      },
      {
        "id": "ma03c",
        "choiceKey": "C",
        "text": "4",
        "isCorrect": false
      },
      {
        "id": "ma03d",
        "choiceKey": "D",
        "text": "7",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c8"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
      "steps": [
        "cos90° = 0.",
        "c² = 9+16 = 25 → c = 5.",
        "Check: cos90° = 0."
      ],
      "trap": "A common miss is choosing “6” or “4” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “6” or “4” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)"
  },
  {
    "id": "TA01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 2,
    "type": "single",
    "prompt": "Azimuth 135° is in which quadrant?",
    "explanation": "135° lies between 90°–180° → SE quadrant.",
    "hint": "Check 90–180 range.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ta01a",
        "choiceKey": "A",
        "text": "NE",
        "isCorrect": false
      },
      {
        "id": "ta01b",
        "choiceKey": "B",
        "text": "SE",
        "isCorrect": true
      },
      {
        "id": "ta01c",
        "choiceKey": "C",
        "text": "SW",
        "isCorrect": false
      },
      {
        "id": "ta01d",
        "choiceKey": "D",
        "text": "NW",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c19"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "Check 90–180 range.",
        "135° lies between 90°–180° → SE quadrant.",
        "Check: 90–180 range."
      ],
      "trap": "A common miss is choosing “NE” or “SW” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “NE” or “SW” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "TA02",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "ΔN=6 ft, ΔE=8 ft. Linear closure distance?",
    "explanation": "√(6²+8²) = √100 = 10 ft.",
    "hint": "Pythagorean theorem.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ta02a",
        "choiceKey": "A",
        "text": "10 ft",
        "isCorrect": true
      },
      {
        "id": "ta02b",
        "choiceKey": "B",
        "text": "14 ft",
        "isCorrect": false
      },
      {
        "id": "ta02c",
        "choiceKey": "C",
        "text": "2 ft",
        "isCorrect": false
      },
      {
        "id": "ta02d",
        "choiceKey": "D",
        "text": "8 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
      "steps": [
        "Pythagorean theorem.",
        "√(6²+8²) = √100 = 10 ft.",
        "Check: Pythagorean theorem."
      ],
      "trap": "A common miss is choosing “14 ft” or “2 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “14 ft” or “2 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook"
  },
  {
    "id": "TA03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Total length 2000 ft, misclosure 0.5 ft. Relative error?",
    "explanation": "2000/0.5 = 4000 → 1:4000.",
    "hint": "Divide length by misclosure.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ta03a",
        "choiceKey": "A",
        "text": "1:4000",
        "isCorrect": true
      },
      {
        "id": "ta03b",
        "choiceKey": "B",
        "text": "1:2000",
        "isCorrect": false
      },
      {
        "id": "ta03c",
        "choiceKey": "C",
        "text": "1:1000",
        "isCorrect": false
      },
      {
        "id": "ta03d",
        "choiceKey": "D",
        "text": "1:500",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c18"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
      "steps": [
        "Divide length by misclosure.",
        "2000/0.5 = 4000 → 1:4000.",
        "Check: Divide length by misclosure."
      ],
      "trap": "A common miss is choosing “1:2000” or “1:1000” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1:2000” or “1:1000” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "EA01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "A consistent +0.01 ft bias is what type of error?",
    "explanation": "Predictable bias = systematic error.",
    "hint": "Repeatable bias.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ea01a",
        "choiceKey": "A",
        "text": "Random",
        "isCorrect": false
      },
      {
        "id": "ea01b",
        "choiceKey": "B",
        "text": "Systematic",
        "isCorrect": true
      },
      {
        "id": "ea01c",
        "choiceKey": "C",
        "text": "Blunder",
        "isCorrect": false
      },
      {
        "id": "ea01d",
        "choiceKey": "D",
        "text": "Gross",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
      "steps": [
        "Repeatable bias.",
        "Predictable bias = systematic error.",
        "Check: Repeatable bias."
      ],
      "trap": "A common miss is choosing “Random” or “Blunder” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Random” or “Blunder” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook"
  },
  {
    "id": "LA03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "multi",
    "prompt": "Which are required for Adverse Possession (OCEAN)? Select two.",
    "explanation": "OCEAN: Open, Continuous, Exclusive, Adverse, Notorious.",
    "hint": "OCEAN names the adverse-possession elements: open, continuous, exclusive, adverse, and notorious.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson, Evidence and Procedures (6th ed., Ch. 11)",
    "choices": [
      {
        "id": "la03a",
        "choiceKey": "A",
        "text": "Open & Notorious",
        "isCorrect": true
      },
      {
        "id": "la03b",
        "choiceKey": "B",
        "text": "Occasional",
        "isCorrect": false
      },
      {
        "id": "la03c",
        "choiceKey": "C",
        "text": "Continuous",
        "isCorrect": true
      },
      {
        "id": "la03d",
        "choiceKey": "D",
        "text": "Hidden",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c4"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson, Evidence and Procedures (6th ed., Ch. 11)",
      "steps": [
        "Write the OCEAN elements, then keep only the two the prompt asks you to select.",
        "OCEAN: Open, Continuous, Exclusive, Adverse, Notorious.",
        "A required element must be open, continuous, exclusive, adverse, and notorious — drop any choice that is only a recording formality."
      ],
      "trap": "Selecting a deed-recording step instead of an OCEAN possession element."
    },
    "trapNote": "Selecting a deed-recording step instead of an OCEAN possession element.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson, Evidence and Procedures (6th ed., Ch. 11)"
  },
  {
    "id": "PA05",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which section is in the Northwest corner of a township?",
    "explanation": "Numbering: 1-6 (E to W), then 7-12 (W to E). Section 6 is NW.",
    "hint": "Starts NE at 1, goes West.",
    "source": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)",
    "choices": [
      {
        "id": "pa05a",
        "choiceKey": "A",
        "text": "Section 6",
        "isCorrect": true
      },
      {
        "id": "pa05b",
        "choiceKey": "B",
        "text": "Section 1",
        "isCorrect": false
      },
      {
        "id": "pa05c",
        "choiceKey": "C",
        "text": "Section 31",
        "isCorrect": false
      },
      {
        "id": "pa05d",
        "choiceKey": "D",
        "text": "Section 36",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c7"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)",
      "steps": [
        "Starts NE at 1, goes West.",
        "Numbering: 1-6 (E to W), then 7-12 (W to E). Section 6 is NW.",
        "Check: Starts NE at 1, goes West."
      ],
      "trap": "A common miss is choosing “Section 1” or “Section 31” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Section 1” or “Section 31” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)"
  },
  {
    "id": "M001",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "What is the area of a triangle with base 10 ft and height 6 ft?",
    "explanation": "A = 1/2 × 10 × 6 = 30 sq ft.",
    "hint": "Use 1/2 bh.",
    "source": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)",
    "choices": [
      {
        "id": "m01a",
        "choiceKey": "A",
        "text": "30 sq ft",
        "isCorrect": true
      },
      {
        "id": "m01b",
        "choiceKey": "B",
        "text": "60 sq ft",
        "isCorrect": false
      },
      {
        "id": "m01c",
        "choiceKey": "C",
        "text": "16 sq ft",
        "isCorrect": false
      },
      {
        "id": "m01d",
        "choiceKey": "D",
        "text": "40 sq ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)",
      "steps": [
        "Use 1/2 bh.",
        "A = 1/2 × 10 × 6 = 30 sq ft.",
        "Check: Use 1/2 bh."
      ],
      "trap": "A common miss is choosing “60 sq ft” or “16 sq ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “60 sq ft” or “16 sq ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Plane Geometry (Triangle Area)"
  },
  {
    "id": "M002",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert 120 degrees to radians.",
    "explanation": "120 × π/180 = 2π/3.",
    "hint": "Multiply by π/180.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)",
    "choices": [
      {
        "id": "m02a",
        "choiceKey": "A",
        "text": "2π/3",
        "isCorrect": true
      },
      {
        "id": "m02b",
        "choiceKey": "B",
        "text": "π/3",
        "isCorrect": false
      },
      {
        "id": "m02c",
        "choiceKey": "C",
        "text": "3π/2",
        "isCorrect": false
      },
      {
        "id": "m02d",
        "choiceKey": "D",
        "text": "π/2",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)",
      "steps": [
        "Multiply by π/180.",
        "120 × π/180 = 2π/3.",
        "Check: Multiply by π/180."
      ],
      "trap": "A common miss is choosing “π/3” or “3π/2” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “π/3” or “3π/2” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Radian Measure)"
  },
  {
    "id": "M003",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Using Law of Sines, if A = 30° and a = 50 ft, what is a/sin(A)?",
    "explanation": "50/sin30° = 50/0.5 = 100.",
    "hint": "sin30° = 0.5.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)",
    "choices": [
      {
        "id": "m03a",
        "choiceKey": "A",
        "text": "100",
        "isCorrect": true
      },
      {
        "id": "m03b",
        "choiceKey": "B",
        "text": "25",
        "isCorrect": false
      },
      {
        "id": "m03c",
        "choiceKey": "C",
        "text": "75",
        "isCorrect": false
      },
      {
        "id": "m03d",
        "choiceKey": "D",
        "text": "50",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c1"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)",
      "steps": [
        "sin30° = 0.5.",
        "50/sin30° = 50/0.5 = 100.",
        "Check: sin30° = 0.5."
      ],
      "trap": "A common miss is choosing “25” or “75” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “25” or “75” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)"
  },
  {
    "id": "M004",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Using Law of Cosines, find c if a=9, b=12, angle=90°.",
    "explanation": "c² = 81+144 = 225 → c = 15 ft.",
    "hint": "cos90° = 0.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
    "choices": [
      {
        "id": "m04a",
        "choiceKey": "A",
        "text": "15 ft",
        "isCorrect": true
      },
      {
        "id": "m04b",
        "choiceKey": "B",
        "text": "21 ft",
        "isCorrect": false
      },
      {
        "id": "m04c",
        "choiceKey": "C",
        "text": "10 ft",
        "isCorrect": false
      },
      {
        "id": "m04d",
        "choiceKey": "D",
        "text": "18 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c8"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
      "steps": [
        "cos90° = 0.",
        "c² = 81+144 = 225 → c = 15 ft.",
        "Check: cos90° = 0."
      ],
      "trap": "A common miss is choosing “21 ft” or “10 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “21 ft” or “10 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)"
  },
  {
    "id": "M005",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Convert 3 miles to feet.",
    "explanation": "3 × 5,280 = 15,840 ft.",
    "hint": "1 mile = 5,280 ft.",
    "source": "NCEES FS Reference Handbook — Units & Conversion Factors",
    "choices": [
      {
        "id": "m05a",
        "choiceKey": "A",
        "text": "15,840 ft",
        "isCorrect": true
      },
      {
        "id": "m05b",
        "choiceKey": "B",
        "text": "5,280 ft",
        "isCorrect": false
      },
      {
        "id": "m05c",
        "choiceKey": "C",
        "text": "1,760 ft",
        "isCorrect": false
      },
      {
        "id": "m05d",
        "choiceKey": "D",
        "text": "52,800 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Units & Conversion Factors",
      "steps": [
        "1 mile = 5,280 ft.",
        "3 × 5,280 = 15,840 ft.",
        "Check: 1 mile = 5,280 ft."
      ],
      "trap": "A common miss is choosing “5,280 ft” or “1,760 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “5,280 ft” or “1,760 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Units & Conversion Factors"
  },
  {
    "id": "M006",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the value of sin(60°)?",
    "explanation": "sin(60°) = √3/2 ≈ 0.866.",
    "hint": "sin(60°) is a special-angle value: √3/2, not 1/2.",
    "source": "NCEES FS Reference Handbook — Trigonometry",
    "choices": [
      {
        "id": "m06a",
        "choiceKey": "A",
        "text": "0.500",
        "isCorrect": false
      },
      {
        "id": "m06b",
        "choiceKey": "B",
        "text": "0.866",
        "isCorrect": true
      },
      {
        "id": "m06c",
        "choiceKey": "C",
        "text": "1.000",
        "isCorrect": false
      },
      {
        "id": "m06d",
        "choiceKey": "D",
        "text": "0.707",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry",
      "steps": [
        "Special angle.",
        "sin(60°) = √3/2 ≈ 0.866.",
        "Check: sin(60°) is a special-angle value: √3/2, not 1/2."
      ],
      "trap": "A common miss is choosing “0.500” or “1.000” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.500” or “1.000” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry"
  },
  {
    "id": "T001",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 2,
    "type": "single",
    "prompt": "An azimuth of 210° lies in which quadrant?",
    "explanation": "180°–270° = SW quadrant.",
    "hint": "Locate 180–270 range.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t01a",
        "choiceKey": "A",
        "text": "NE",
        "isCorrect": false
      },
      {
        "id": "t01b",
        "choiceKey": "B",
        "text": "SE",
        "isCorrect": false
      },
      {
        "id": "t01c",
        "choiceKey": "C",
        "text": "SW",
        "isCorrect": true
      },
      {
        "id": "t01d",
        "choiceKey": "D",
        "text": "NW",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c19"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "Locate 180–270 range.",
        "180°–270° = SW quadrant.",
        "Check: Locate 180–270 range."
      ],
      "trap": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "T002",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "ΔN = 3 ft, ΔE = 4 ft. Linear closure?",
    "explanation": "√(9+16) = 5 ft.",
    "hint": "Pythagorean theorem.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t02a",
        "choiceKey": "A",
        "text": "5 ft",
        "isCorrect": true
      },
      {
        "id": "t02b",
        "choiceKey": "B",
        "text": "7 ft",
        "isCorrect": false
      },
      {
        "id": "t02c",
        "choiceKey": "C",
        "text": "1 ft",
        "isCorrect": false
      },
      {
        "id": "t02d",
        "choiceKey": "D",
        "text": "4 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
      "steps": [
        "Pythagorean theorem.",
        "√(9+16) = 5 ft.",
        "Check: Pythagorean theorem."
      ],
      "trap": "A common miss is choosing “7 ft” or “1 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “7 ft” or “1 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook"
  },
  {
    "id": "T003",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Total traverse 2500 ft, misclosure 0.5 ft. Relative error?",
    "explanation": "2500/0.5 = 5000 → 1:5000.",
    "hint": "Divide total by misclosure.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t03a",
        "choiceKey": "A",
        "text": "1:500",
        "isCorrect": false
      },
      {
        "id": "t03b",
        "choiceKey": "B",
        "text": "1:2500",
        "isCorrect": false
      },
      {
        "id": "t03c",
        "choiceKey": "C",
        "text": "1:5000",
        "isCorrect": true
      },
      {
        "id": "t03d",
        "choiceKey": "D",
        "text": "1:1250",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c18"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
      "steps": [
        "Divide total by misclosure.",
        "2500/0.5 = 5000 → 1:5000.",
        "Check: Divide total by misclosure."
      ],
      "trap": "A common miss is choosing “1:500” or “1:2500” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1:500” or “1:2500” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "T004",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Line bearing N30E, length 100 ft. Latitude component?",
    "explanation": "Lat = 100 × cos30° ≈ 86.6 ft.",
    "hint": "Use D × cos(θ).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t04a",
        "choiceKey": "A",
        "text": "86.6 ft",
        "isCorrect": true
      },
      {
        "id": "t04b",
        "choiceKey": "B",
        "text": "50 ft",
        "isCorrect": false
      },
      {
        "id": "t04c",
        "choiceKey": "C",
        "text": "100 ft",
        "isCorrect": false
      },
      {
        "id": "t04d",
        "choiceKey": "D",
        "text": "70 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Use D × cos(θ).",
        "Lat = 100 × cos30° ≈ 86.6 ft.",
        "Check: Use D × cos(θ)."
      ],
      "trap": "A common miss is choosing “50 ft” or “100 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “50 ft” or “100 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "T005",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Line bearing N30E, length 100 ft. Departure component?",
    "explanation": "Dep = 100 × sin30° = 50 ft.",
    "hint": "Use D × sin(θ).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t05a",
        "choiceKey": "A",
        "text": "50 ft",
        "isCorrect": true
      },
      {
        "id": "t05b",
        "choiceKey": "B",
        "text": "86.6 ft",
        "isCorrect": false
      },
      {
        "id": "t05c",
        "choiceKey": "C",
        "text": "70 ft",
        "isCorrect": false
      },
      {
        "id": "t05d",
        "choiceKey": "D",
        "text": "30 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Use D × sin(θ).",
        "Dep = 100 × sin30° = 50 ft.",
        "Check: Use D × sin(θ)."
      ],
      "trap": "A common miss is choosing “86.6 ft” or “70 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “86.6 ft” or “70 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "T006",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "Compass Rule adjusts what proportionally?",
    "explanation": "Distributes closure in both lat and dep proportional to line length.",
    "hint": "Proportional to line length.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t06a",
        "choiceKey": "A",
        "text": "Only latitudes",
        "isCorrect": false
      },
      {
        "id": "t06b",
        "choiceKey": "B",
        "text": "Only departures",
        "isCorrect": false
      },
      {
        "id": "t06c",
        "choiceKey": "C",
        "text": "Lat & Dep based on line length",
        "isCorrect": true
      },
      {
        "id": "t06d",
        "choiceKey": "D",
        "text": "Interior angles only",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c3"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "Proportional to line length.",
        "Distributes closure in both lat and dep proportional to line length.",
        "Check: Proportional to line length."
      ],
      "trap": "A common miss is choosing “Only latitudes” or “Only departures” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only latitudes” or “Only departures” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "T007",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert bearing S45W to azimuth.",
    "explanation": "SW quadrant: 180° + 45° = 225°.",
    "hint": "Add 180° for SW.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t07a",
        "choiceKey": "A",
        "text": "225°",
        "isCorrect": true
      },
      {
        "id": "t07b",
        "choiceKey": "B",
        "text": "135°",
        "isCorrect": false
      },
      {
        "id": "t07c",
        "choiceKey": "C",
        "text": "315°",
        "isCorrect": false
      },
      {
        "id": "t07d",
        "choiceKey": "D",
        "text": "45°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "Add 180° for SW.",
        "SW quadrant: 180° + 45° = 225°.",
        "Check: Add 180° for SW."
      ],
      "trap": "A common miss is choosing “135°” or “315°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “135°” or “315°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "T008",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "Lat +50 ft, Dep −50 ft. Which quadrant?",
    "explanation": "Positive lat = north, negative dep = west → NW.",
    "hint": "Check sign of each component.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t08a",
        "choiceKey": "A",
        "text": "NE",
        "isCorrect": false
      },
      {
        "id": "t08b",
        "choiceKey": "B",
        "text": "NW",
        "isCorrect": true
      },
      {
        "id": "t08c",
        "choiceKey": "C",
        "text": "SE",
        "isCorrect": false
      },
      {
        "id": "t08d",
        "choiceKey": "D",
        "text": "SW",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Check sign of each component.",
        "Positive lat = north, negative dep = west → NW.",
        "Check: sign of each component."
      ],
      "trap": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "E001",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which error type results from instrument miscalibration?",
    "explanation": "Systematic errors follow predictable patterns.",
    "hint": "Instrument miscalibration produces a repeatable bias, which is a systematic error.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "e01a",
        "choiceKey": "A",
        "text": "Random",
        "isCorrect": false
      },
      {
        "id": "e01b",
        "choiceKey": "B",
        "text": "Systematic",
        "isCorrect": true
      },
      {
        "id": "e01c",
        "choiceKey": "C",
        "text": "Blunder",
        "isCorrect": false
      },
      {
        "id": "e01d",
        "choiceKey": "D",
        "text": "Personal",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
      "steps": [
        "Ask whether the instrument error repeats in the same direction or scatters around the true value.",
        "Systematic errors follow predictable patterns.",
        "A calibration bias is systematic: it is repeatable, so averaging alone will not cancel it."
      ],
      "trap": "Calling a miscalibration a blunder or a random personal error."
    },
    "trapNote": "Calling a miscalibration a blunder or a random personal error.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook"
  },
  {
    "id": "E002",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Level loop 1 mile, allowable misclosure (0.02√miles)?",
    "explanation": "Tolerance ≈ 0.02√1 = 0.02 ft.",
    "hint": "Apply 0.02 × √distance.",
    "source": "FGCS Standards and Specifications for Geodetic Control Networks; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5)",
    "choices": [
      {
        "id": "e02a",
        "choiceKey": "A",
        "text": "0.02 ft",
        "isCorrect": true
      },
      {
        "id": "e02b",
        "choiceKey": "B",
        "text": "0.20 ft",
        "isCorrect": false
      },
      {
        "id": "e02c",
        "choiceKey": "C",
        "text": "0.002 ft",
        "isCorrect": false
      },
      {
        "id": "e02d",
        "choiceKey": "D",
        "text": "2 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c13"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "FGCS Standards and Specifications for Geodetic Control Networks; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5)",
      "steps": [
        "Apply 0.02 × √distance.",
        "Tolerance ≈ 0.02√1 = 0.02 ft.",
        "Check: Apply 0.02 × √distance."
      ],
      "trap": "A common miss is choosing “0.20 ft” or “0.002 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.20 ft” or “0.002 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "FGCS Standards and Specifications for Geodetic Control Networks; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5)"
  },
  {
    "id": "E003",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Rounding 12.347 to three significant figures?",
    "explanation": "Three sig figs: 12.3. Next digit (4) < 5, no round up.",
    "hint": "Count significant digits.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 2 — Significant Figures & Rounding)",
    "choices": [
      {
        "id": "e03a",
        "choiceKey": "A",
        "text": "12.3",
        "isCorrect": true
      },
      {
        "id": "e03b",
        "choiceKey": "B",
        "text": "12.35",
        "isCorrect": false
      },
      {
        "id": "e03c",
        "choiceKey": "C",
        "text": "12.34",
        "isCorrect": false
      },
      {
        "id": "e03d",
        "choiceKey": "D",
        "text": "12.300",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c22"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 2 — Significant Figures & Rounding)",
      "steps": [
        "Count significant digits.",
        "Three sig figs: 12.3. Next digit (4) < 5, no round up.",
        "Check: Count significant digits."
      ],
      "trap": "A common miss is choosing “12.35” or “12.34” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “12.35” or “12.34” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 2 — Significant Figures & Rounding)"
  },
  {
    "id": "E004",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "EDM shows +0.02 ft bias repeatedly over 100 ft. This indicates:",
    "explanation": "Consistent bias = systematic error.",
    "hint": "Repeated consistent bias.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "e04a",
        "choiceKey": "A",
        "text": "Random error",
        "isCorrect": false
      },
      {
        "id": "e04b",
        "choiceKey": "B",
        "text": "Systematic error",
        "isCorrect": true
      },
      {
        "id": "e04c",
        "choiceKey": "C",
        "text": "Blunder",
        "isCorrect": false
      },
      {
        "id": "e04d",
        "choiceKey": "D",
        "text": "Personal error",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
      "steps": [
        "Repeated consistent bias.",
        "Consistent bias = systematic error.",
        "Check: Repeated consistent bias."
      ],
      "trap": "A common miss is choosing “Random error” or “Blunder” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Random error” or “Blunder” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook"
  },
  {
    "id": "L001",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "If monuments conflict with record distances, which controls?",
    "explanation": "Original monuments have higher priority than measurements.",
    "hint": "Physical evidence controls.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); Robillard & Wilson (6th ed., Ch. 9)",
    "choices": [
      {
        "id": "l01a",
        "choiceKey": "A",
        "text": "Area",
        "isCorrect": false
      },
      {
        "id": "l01b",
        "choiceKey": "B",
        "text": "Monuments",
        "isCorrect": true
      },
      {
        "id": "l01c",
        "choiceKey": "C",
        "text": "Bearings",
        "isCorrect": false
      },
      {
        "id": "l01d",
        "choiceKey": "D",
        "text": "Distances",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); Robillard & Wilson (6th ed., Ch. 9)",
      "steps": [
        "Physical evidence controls.",
        "Original monuments have higher priority than measurements.",
        "Check: Physical evidence controls."
      ],
      "trap": "A common miss is choosing “Area” or “Bearings” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Area” or “Bearings” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); Robillard & Wilson (6th ed., Ch. 9)"
  },
  {
    "id": "L002",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "In sequential conveyances, who has senior rights?",
    "explanation": "First in time is senior.",
    "hint": "Chronological priority.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)",
    "choices": [
      {
        "id": "l02a",
        "choiceKey": "A",
        "text": "Most recent grantee",
        "isCorrect": false
      },
      {
        "id": "l02b",
        "choiceKey": "B",
        "text": "Original grantor",
        "isCorrect": false
      },
      {
        "id": "l02c",
        "choiceKey": "C",
        "text": "First grantee in time",
        "isCorrect": true
      },
      {
        "id": "l02d",
        "choiceKey": "D",
        "text": "All equally",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)",
      "steps": [
        "Chronological priority.",
        "First in time is senior.",
        "Check: Chronological priority."
      ],
      "trap": "A common miss is choosing “Most recent grantee” or “Original grantor” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Most recent grantee” or “Original grantor” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)"
  },
  {
    "id": "L003",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "Long-term occupation conflicting with record description relates to:",
    "explanation": "Occupation evidence may clarify or conflict with record description.",
    "hint": "Physical use vs written record.",
    "source": "Robillard & Wilson, Evidence and Procedures for Boundary Location (6th ed., Ch. 11 — Occupation Evidence); Brown’s Boundary Control (6th ed., Ch. 3)",
    "choices": [
      {
        "id": "l03a",
        "choiceKey": "A",
        "text": "Parol evidence",
        "isCorrect": false
      },
      {
        "id": "l03b",
        "choiceKey": "B",
        "text": "Record vs occupation",
        "isCorrect": true
      },
      {
        "id": "l03c",
        "choiceKey": "C",
        "text": "Junior rights",
        "isCorrect": false
      },
      {
        "id": "l03d",
        "choiceKey": "D",
        "text": "Aliquot parts",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Robillard & Wilson, Evidence and Procedures for Boundary Location (6th ed., Ch. 11 — Occupation Evidence); Brown’s Boundary Control (6th ed., Ch. 3)",
      "steps": [
        "Physical use vs written record.",
        "Occupation evidence may clarify or conflict with record description.",
        "Check: Physical use vs written record."
      ],
      "trap": "A common miss is choosing “Parol evidence” or “Junior rights” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Parol evidence” or “Junior rights” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Robillard & Wilson, Evidence and Procedures for Boundary Location (6th ed., Ch. 11 — Occupation Evidence); Brown’s Boundary Control (6th ed., Ch. 3)"
  },
  {
    "id": "P001",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "How many acres in a quarter section?",
    "explanation": "640 / 4 = 160 acres.",
    "hint": "Divide 640 by 4.",
    "source": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)",
    "choices": [
      {
        "id": "p01a",
        "choiceKey": "A",
        "text": "160",
        "isCorrect": true
      },
      {
        "id": "p01b",
        "choiceKey": "B",
        "text": "80",
        "isCorrect": false
      },
      {
        "id": "p01c",
        "choiceKey": "C",
        "text": "320",
        "isCorrect": false
      },
      {
        "id": "p01d",
        "choiceKey": "D",
        "text": "640",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c24"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)",
      "steps": [
        "Divide 640 by 4.",
        "640 / 4 = 160 acres.",
        "Check: Divide 640 by 4."
      ],
      "trap": "A common miss is choosing “80” or “320” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “80” or “320” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)"
  },
  {
    "id": "P002",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "A quarter-quarter section has how many acres?",
    "explanation": "640 / 16 = 40 acres.",
    "hint": "Divide 640 by 16.",
    "source": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)",
    "choices": [
      {
        "id": "p02a",
        "choiceKey": "A",
        "text": "40 acres",
        "isCorrect": true
      },
      {
        "id": "p02b",
        "choiceKey": "B",
        "text": "80 acres",
        "isCorrect": false
      },
      {
        "id": "p02c",
        "choiceKey": "C",
        "text": "160 acres",
        "isCorrect": false
      },
      {
        "id": "p02d",
        "choiceKey": "D",
        "text": "20 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c24"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)",
      "steps": [
        "Divide 640 by 16.",
        "640 / 16 = 40 acres.",
        "Check: Divide 640 by 16."
      ],
      "trap": "A common miss is choosing “80 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “80 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Subdivision of Sections & Aliquot Parts)"
  },
  {
    "id": "P003",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "Restoring a lost interior section corner typically uses:",
    "explanation": "Interior corners use double proportionate measurement.",
    "hint": "Interior vs exterior rule.",
    "source": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)",
    "choices": [
      {
        "id": "p03a",
        "choiceKey": "A",
        "text": "Single proportionate",
        "isCorrect": false
      },
      {
        "id": "p03b",
        "choiceKey": "B",
        "text": "Double proportionate",
        "isCorrect": true
      },
      {
        "id": "p03c",
        "choiceKey": "C",
        "text": "Bearing intersection",
        "isCorrect": false
      },
      {
        "id": "p03d",
        "choiceKey": "D",
        "text": "Record distance only",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c15"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)",
      "steps": [
        "Interior vs exterior rule.",
        "Interior corners use double proportionate measurement.",
        "Check: Interior vs exterior rule."
      ],
      "trap": "A common miss is choosing “Single proportionate” or “Bearing intersection” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Single proportionate” or “Bearing intersection” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)"
  },
  {
    "id": "P004",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 4,
    "type": "multi",
    "prompt": "Which about township lines are true? Select all.",
    "explanation": "Township lines run east-west, spaced 6 miles apart.",
    "hint": "Township vs range orientation.",
    "source": "2009 BLM Manual § 3-3 (Township & Range Lines)",
    "choices": [
      {
        "id": "p04a",
        "choiceKey": "A",
        "text": "Run east-west",
        "isCorrect": true
      },
      {
        "id": "p04b",
        "choiceKey": "B",
        "text": "Run north-south",
        "isCorrect": false
      },
      {
        "id": "p04c",
        "choiceKey": "C",
        "text": "Spaced 6 miles apart",
        "isCorrect": true
      },
      {
        "id": "p04d",
        "choiceKey": "D",
        "text": "Define range lines",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c25"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-3 (Township & Range Lines)",
      "steps": [
        "Township vs range orientation.",
        "Township lines run east-west, spaced 6 miles apart.",
        "Check: Township vs range orientation."
      ],
      "trap": "The usual miss is checking a nearby idea that is not required, or leaving out one required element."
    },
    "trapNote": "The usual miss is checking a nearby idea that is not required, or leaving out one required element.",
    "citation": "2009 BLM Manual § 3-3 (Township & Range Lines)"
  },
  {
    "id": "DS1-01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "A parcel strip is a trapezoid with parallel sides 240 ft and 180 ft, and perpendicular distance 120 ft. What is the area?",
    "explanation": "A = (240+180)/2 × 120 = 210 × 120 = 25,200 ft².",
    "hint": "Trapezoid: A = (b₁+b₂)/2 × h.",
    "source": "NCEES FS Reference Handbook — Plane Geometry (Trapezoid Area)",
    "choices": [
      {
        "id": "ds101a",
        "choiceKey": "A",
        "text": "24,000 ft²",
        "isCorrect": false
      },
      {
        "id": "ds101b",
        "choiceKey": "B",
        "text": "25,200 ft²",
        "isCorrect": true
      },
      {
        "id": "ds101c",
        "choiceKey": "C",
        "text": "26,400 ft²",
        "isCorrect": false
      },
      {
        "id": "ds101d",
        "choiceKey": "D",
        "text": "28,800 ft²",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Plane Geometry (Trapezoid Area)",
      "steps": [
        "Trapezoid: A = (b₁+b₂)/2 × h.",
        "A = (240+180)/2 × 120 = 210 × 120 = 25,200 ft².",
        "Check: Trapezoid: A = (b₁+b₂)/2 × h."
      ],
      "trap": "A common miss is choosing “24,000 ft²” or “26,400 ft²” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “24,000 ft²” or “26,400 ft²” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Plane Geometry (Trapezoid Area)"
  },
  {
    "id": "DS1-02",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "Find the area of triangle with vertices A(1000,1000), B(1120,1040), C(1080,1180).",
    "explanation": "½|1000(1040−1180)+1120(1180−1000)+1080(1000−1040)| = ½|−140000+201600−43200| = 9,200 ft².",
    "hint": "Use the coordinate formula: ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds102a",
        "choiceKey": "A",
        "text": "7,600 ft²",
        "isCorrect": false
      },
      {
        "id": "ds102b",
        "choiceKey": "B",
        "text": "8,400 ft²",
        "isCorrect": false
      },
      {
        "id": "ds102c",
        "choiceKey": "C",
        "text": "9,200 ft²",
        "isCorrect": true
      },
      {
        "id": "ds102d",
        "choiceKey": "D",
        "text": "10,800 ft²",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook",
      "steps": [
        "Use the coordinate formula: ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|.",
        "½|1000(1040−1180)+1120(1180−1000)+1080(1000−1040)| = ½|−140000+201600−43200| = 9,200 ft².",
        "Check: Use the coordinate formula: ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|."
      ],
      "trap": "A common miss is choosing “7,600 ft²” or “8,400 ft²” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “7,600 ft²” or “8,400 ft²” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert S 35°20' E to azimuth.",
    "explanation": "SE quadrant: Az = 180° − 35°20' = 144°40'.",
    "hint": "For S_E bearings: Az = 180° − θ.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds103a",
        "choiceKey": "A",
        "text": "35°20'",
        "isCorrect": false
      },
      {
        "id": "ds103b",
        "choiceKey": "B",
        "text": "144°40'",
        "isCorrect": true
      },
      {
        "id": "ds103c",
        "choiceKey": "C",
        "text": "215°20'",
        "isCorrect": false
      },
      {
        "id": "ds103d",
        "choiceKey": "D",
        "text": "324°40'",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "For S_E bearings: Az = 180° − θ.",
        "SE quadrant: Az = 180° − 35°20' = 144°40'.",
        "Check: For S_E bearings: Az = 180° − θ."
      ],
      "trap": "A common miss is choosing “35°20'” or “215°20'” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “35°20'” or “215°20'” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-04",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert azimuth 287°15' to quadrant bearing.",
    "explanation": "NW quadrant: θ = 360° − 287°15' = 72°45'. Bearing = N 72°45' W.",
    "hint": "Azimuth 270−360 is NW: θ = 360 − Az.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds104a",
        "choiceKey": "A",
        "text": "N 72°45' E",
        "isCorrect": false
      },
      {
        "id": "ds104b",
        "choiceKey": "B",
        "text": "N 72°45' W",
        "isCorrect": true
      },
      {
        "id": "ds104c",
        "choiceKey": "C",
        "text": "S 72°45' W",
        "isCorrect": false
      },
      {
        "id": "ds104d",
        "choiceKey": "D",
        "text": "N 17°15' W",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "Azimuth 270−360 is NW: θ = 360 − Az.",
        "NW quadrant: θ = 360° − 287°15' = 72°45'. Bearing = N 72°45' W.",
        "Check: Azimuth 270−360 is NW: θ = 360 − Az."
      ],
      "trap": "A common miss is choosing “N 72°45' E” or “S 72°45' W” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “N 72°45' E” or “S 72°45' W” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-05",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "A line is N 28°00' E, distance = 356.20 ft. What are ΔN and ΔE?",
    "explanation": "ΔN = 356.2 × cos28° ≈ 314.5 ft. ΔE = 356.2 × sin28° ≈ 167.2 ft.",
    "hint": "Lat = D×cos(θ), Dep = D×sin(θ).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds105a",
        "choiceKey": "A",
        "text": "ΔN = +314.5, ΔE = +167.2",
        "isCorrect": true
      },
      {
        "id": "ds105b",
        "choiceKey": "B",
        "text": "ΔN = +167.2, ΔE = +314.5",
        "isCorrect": false
      },
      {
        "id": "ds105c",
        "choiceKey": "C",
        "text": "ΔN = −314.5, ΔE = +167.2",
        "isCorrect": false
      },
      {
        "id": "ds105d",
        "choiceKey": "D",
        "text": "ΔN = +314.5, ΔE = −167.2",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Lat = D×cos(θ), Dep = D×sin(θ).",
        "ΔN = 356.2 × cos28° ≈ 314.5 ft. ΔE = 356.2 × sin28° ≈ 167.2 ft.",
        "Check: Lat = D×cos(θ), Dep = D×sin(θ)."
      ],
      "trap": "A common miss is choosing “ΔN = +167.2, ΔE = +314.5” or “ΔN = −314.5, ΔE = +167.2” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ΔN = +167.2, ΔE = +314.5” or “ΔN = −314.5, ΔE = +167.2” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-06",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "From P(5000,10000) to Q(5340,9780), find distance and bearing.",
    "explanation": "ΔE=+340, ΔN=−220. Dist = √(340²+220²) = 404.97 ft. SE quadrant, θ = atan(340/220) ≈ 57°06'. Bearing = S 57°06' E.",
    "hint": "Compute ΔE and ΔN, then distance by Pythagorean and angle by atan.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds106a",
        "choiceKey": "A",
        "text": "404.97 ft, S 57°06' E",
        "isCorrect": true
      },
      {
        "id": "ds106b",
        "choiceKey": "B",
        "text": "404.97 ft, N 57°06' E",
        "isCorrect": false
      },
      {
        "id": "ds106c",
        "choiceKey": "C",
        "text": "276.59 ft, S 32°54' E",
        "isCorrect": false
      },
      {
        "id": "ds106d",
        "choiceKey": "D",
        "text": "404.97 ft, S 32°54' E",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11",
      "c2"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook",
      "steps": [
        "Compute ΔE and ΔN, then distance by Pythagorean and angle by atan.",
        "ΔE=+340, ΔN=−220. Dist = √(340²+220²) = 404.97 ft. SE quadrant, θ = atan(340/220) ≈ 57°06'. Bearing = S 57°06' E.",
        "Check: Compute ΔE and ΔN, then distance by Pythagorean and angle by atan."
      ],
      "trap": "A common miss is choosing “404.97 ft, N 57°06' E” or “276.59 ft, S 32°54' E” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “404.97 ft, N 57°06' E” or “276.59 ft, S 32°54' E” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-07",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "A lot is 2.30 chains by 165 ft. What is area in acres? (1 chain = 66 ft, 1 acre = 43,560 ft²)",
    "explanation": "2.30 × 66 = 151.8 ft. Area = 151.8 × 165 = 25,047 ft² ÷ 43,560 ≈ 0.58 ac.",
    "hint": "Convert chains to feet first, then divide ft² by 43,560.",
    "source": "2009 BLM Manual § 2-42 (Gunter’s Chain & Acre Conversion); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds107a",
        "choiceKey": "A",
        "text": "0.46 ac",
        "isCorrect": false
      },
      {
        "id": "ds107b",
        "choiceKey": "B",
        "text": "0.58 ac",
        "isCorrect": true
      },
      {
        "id": "ds107c",
        "choiceKey": "C",
        "text": "0.66 ac",
        "isCorrect": false
      },
      {
        "id": "ds107d",
        "choiceKey": "D",
        "text": "0.87 ac",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 2-42 (Gunter’s Chain & Acre Conversion); NCEES FS Reference Handbook",
      "steps": [
        "Convert chains to feet first, then divide ft² by 43,560.",
        "2.30 × 66 = 151.8 ft. Area = 151.8 × 165 = 25,047 ft² ÷ 43,560 ≈ 0.58 ac.",
        "Check: Convert chains to feet first, then divide ft² by 43,560."
      ],
      "trap": "A common miss is choosing “0.46 ac” or “0.66 ac” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.46 ac” or “0.66 ac” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 2-42 (Gunter’s Chain & Acre Conversion); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-08",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Traverse sums: ΣLat = +0.84 ft and ΣDep = −1.12 ft. What is linear misclosure?",
    "explanation": "LEC = √(0.84² + 1.12²) = √1.96 = 1.40 ft.",
    "hint": "LEC = √(ΣLat² + ΣDep²).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds108a",
        "choiceKey": "A",
        "text": "0.28 ft",
        "isCorrect": false
      },
      {
        "id": "ds108b",
        "choiceKey": "B",
        "text": "1.40 ft",
        "isCorrect": true
      },
      {
        "id": "ds108c",
        "choiceKey": "C",
        "text": "1.96 ft",
        "isCorrect": false
      },
      {
        "id": "ds108d",
        "choiceKey": "D",
        "text": "2.08 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
      "steps": [
        "LEC = √(ΣLat² + ΣDep²).",
        "LEC = √(0.84² + 1.12²) = √1.96 = 1.40 ft.",
        "Check: LEC = √(ΣLat² + ΣDep²)."
      ],
      "trap": "A common miss is choosing “0.28 ft” or “1.96 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.28 ft” or “1.96 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-09",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "Coordinate polygon: (100,100), (300,100), (350,220), (180,300), (100,220). What is the area?",
    "explanation": "Shoelace: Σ(xi·yi+1)=230,600; Σ(yi·xi+1)=156,600. A = ½|74,000| = 37,000 ft².",
    "hint": "Apply the shoelace (coordinate) method.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds109a",
        "choiceKey": "A",
        "text": "34,600 ft²",
        "isCorrect": false
      },
      {
        "id": "ds109b",
        "choiceKey": "B",
        "text": "35,700 ft²",
        "isCorrect": false
      },
      {
        "id": "ds109c",
        "choiceKey": "C",
        "text": "37,000 ft²",
        "isCorrect": true
      },
      {
        "id": "ds109d",
        "choiceKey": "D",
        "text": "38,200 ft²",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook",
      "steps": [
        "Apply the shoelace (coordinate) method.",
        "Shoelace: Σ(xi·yi+1)=230,600; Σ(yi·xi+1)=156,600. A = ½|74,000| = 37,000 ft².",
        "Check: Apply the shoelace (coordinate) method."
      ],
      "trap": "A common miss is choosing “34,600 ft²” or “35,700 ft²” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “34,600 ft²” or “35,700 ft²” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 12 — Area by Coordinates); NCEES FS Reference Handbook"
  },
  {
    "id": "DS1-10",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Line AB goes A(1000,1000) to B(1400,1000). Point C lies 75 ft left of AB at station 250 ft from A. Coordinates of C?",
    "explanation": "AB is due east. Station 250 → (1250,1000). Left of east = north (+y). C = (1250, 1075).",
    "hint": "Left/right is relative to direction of travel.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Route Stationing & Offsets)",
    "choices": [
      {
        "id": "ds110a",
        "choiceKey": "A",
        "text": "(1250, 1075)",
        "isCorrect": true
      },
      {
        "id": "ds110b",
        "choiceKey": "B",
        "text": "(1250, 925)",
        "isCorrect": false
      },
      {
        "id": "ds110c",
        "choiceKey": "C",
        "text": "(1075, 1250)",
        "isCorrect": false
      },
      {
        "id": "ds110d",
        "choiceKey": "D",
        "text": "(925, 1250)",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Route Stationing & Offsets)",
      "steps": [
        "Left/right is relative to direction of travel.",
        "AB is due east. Station 250 → (1250,1000). Left of east = north (+y). C = (1250, 1075).",
        "Check: Left/right is relative to direction of travel."
      ],
      "trap": "A common miss is choosing “(1250, 925)” or “(1075, 1250)” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “(1250, 925)” or “(1075, 1250)” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Route Stationing & Offsets)"
  },
  {
    "id": "DS2-01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "A 6-sided closed traverse has interior angles summing to 719°58'40\". What is the angular misclosure?",
    "explanation": "Theoretical = (6−2)×180° = 720°. Misclosure = 719°58'40\" − 720° = −1'20\".",
    "hint": "Interior angle sum = (n−2)×180°.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Polygon Angular Misclosure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds201a",
        "choiceKey": "A",
        "text": "+1'20\"",
        "isCorrect": false
      },
      {
        "id": "ds201b",
        "choiceKey": "B",
        "text": "−1'20\"",
        "isCorrect": true
      },
      {
        "id": "ds201c",
        "choiceKey": "C",
        "text": "+0'40\"",
        "isCorrect": false
      },
      {
        "id": "ds201d",
        "choiceKey": "D",
        "text": "−0'40\"",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Polygon Angular Misclosure); NCEES FS Reference Handbook",
      "steps": [
        "Interior angle sum = (n−2)×180°.",
        "Theoretical = (6−2)×180° = 720°. Misclosure = 719°58'40\" − 720° = −1'20\".",
        "Check: Interior angle sum = (n−2)×180°."
      ],
      "trap": "A common miss is choosing “+1'20\"” or “+0'40\"” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “+1'20\"” or “+0'40\"” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Polygon Angular Misclosure); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-02",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "From the previous question (−1'20\" misclosure, 6 angles), what equal correction applies per angle?",
    "explanation": "Correction = +80\"/6 = +13.3\" per angle.",
    "hint": "Divide total correction equally among angles.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Angle Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds202a",
        "choiceKey": "A",
        "text": "+0'13.3\" per angle",
        "isCorrect": true
      },
      {
        "id": "ds202b",
        "choiceKey": "B",
        "text": "−0'13.3\" per angle",
        "isCorrect": false
      },
      {
        "id": "ds202c",
        "choiceKey": "C",
        "text": "+0'40\" per angle",
        "isCorrect": false
      },
      {
        "id": "ds202d",
        "choiceKey": "D",
        "text": "−0'40\" per angle",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Angle Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "Divide total correction equally among angles.",
        "Correction = +80\"/6 = +13.3\" per angle.",
        "Check: Divide total correction equally among angles."
      ],
      "trap": "A common miss is choosing “−0'13.3\" per angle” or “+0'40\" per angle” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “−0'13.3\" per angle” or “+0'40\" per angle” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Angle Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Line: N 30° E, distance = 500 ft. Compute latitude and departure.",
    "explanation": "Lat = 500×cos30° = 433.01, Dep = 500×sin30° = 250.00.",
    "hint": "Lat = D×cos(θ), Dep = D×sin(θ).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds203a",
        "choiceKey": "A",
        "text": "Lat = +433.01, Dep = +250.00",
        "isCorrect": true
      },
      {
        "id": "ds203b",
        "choiceKey": "B",
        "text": "Lat = +250.00, Dep = +433.01",
        "isCorrect": false
      },
      {
        "id": "ds203c",
        "choiceKey": "C",
        "text": "Lat = −433.01, Dep = +250.00",
        "isCorrect": false
      },
      {
        "id": "ds203d",
        "choiceKey": "D",
        "text": "Lat = +433.01, Dep = −250.00",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Lat = D×cos(θ), Dep = D×sin(θ).",
        "Lat = 500×cos30° = 433.01, Dep = 500×sin30° = 250.00.",
        "Check: Lat = D×cos(θ), Dep = D×sin(θ)."
      ],
      "trap": "A common miss is choosing “Lat = +250.00, Dep = +433.01” or “Lat = −433.01, Dep = +250.00” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Lat = +250.00, Dep = +433.01” or “Lat = −433.01, Dep = +250.00” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-04",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Closed traverse sums: ΣLat = +0.45 ft, ΣDep = −0.30 ft. Closure components back to start?",
    "explanation": "Closure = negative of sums: ΔN = −0.45, ΔE = +0.30.",
    "hint": "Closure vector is the negative of the sum of errors.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds204a",
        "choiceKey": "A",
        "text": "ΔN = +0.45, ΔE = −0.30",
        "isCorrect": false
      },
      {
        "id": "ds204b",
        "choiceKey": "B",
        "text": "ΔN = −0.45, ΔE = +0.30",
        "isCorrect": true
      },
      {
        "id": "ds204c",
        "choiceKey": "C",
        "text": "ΔN = +0.30, ΔE = −0.45",
        "isCorrect": false
      },
      {
        "id": "ds204d",
        "choiceKey": "D",
        "text": "ΔN = −0.30, ΔE = +0.45",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
      "steps": [
        "Closure vector is the negative of the sum of errors.",
        "Closure = negative of sums: ΔN = −0.45, ΔE = +0.30.",
        "Check: Closure vector is the negative of the sum of errors."
      ],
      "trap": "A common miss is choosing “ΔN = +0.45, ΔE = −0.30” or “ΔN = +0.30, ΔE = −0.45” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ΔN = +0.45, ΔE = −0.30” or “ΔN = +0.30, ΔE = −0.45” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-05",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "ΣLat = +0.45 ft, ΣDep = −0.30 ft. What is the linear error of closure (LEC)?",
    "explanation": "LEC = √(0.45² + 0.30²) = √0.2925 ≈ 0.54 ft.",
    "hint": "LEC = √(ΣLat² + ΣDep²).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds205a",
        "choiceKey": "A",
        "text": "0.54 ft",
        "isCorrect": true
      },
      {
        "id": "ds205b",
        "choiceKey": "B",
        "text": "0.75 ft",
        "isCorrect": false
      },
      {
        "id": "ds205c",
        "choiceKey": "C",
        "text": "0.30 ft",
        "isCorrect": false
      },
      {
        "id": "ds205d",
        "choiceKey": "D",
        "text": "0.45 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook",
      "steps": [
        "LEC = √(ΣLat² + ΣDep²).",
        "LEC = √(0.45² + 0.30²) = √0.2925 ≈ 0.54 ft.",
        "Check: LEC = √(ΣLat² + ΣDep²)."
      ],
      "trap": "A common miss is choosing “0.75 ft” or “0.30 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.75 ft” or “0.30 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-06",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Traverse total length 2,750 ft, LEC = 0.55 ft. Approximate precision ratio?",
    "explanation": "2750/0.55 = 5000 → 1:5,000.",
    "hint": "Precision = 1:(perimeter/LEC).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds206a",
        "choiceKey": "A",
        "text": "1:500",
        "isCorrect": false
      },
      {
        "id": "ds206b",
        "choiceKey": "B",
        "text": "1:1,200",
        "isCorrect": false
      },
      {
        "id": "ds206c",
        "choiceKey": "C",
        "text": "1:5,000",
        "isCorrect": true
      },
      {
        "id": "ds206d",
        "choiceKey": "D",
        "text": "1:27,500",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c18"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
      "steps": [
        "Precision = 1:(perimeter/LEC).",
        "2750/0.55 = 5000 → 1:5,000.",
        "Check: Precision = 1:(perimeter/LEC)."
      ],
      "trap": "A common miss is choosing “1:500” or “1:1,200” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1:500” or “1:1,200” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-07",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "Bowditch: course = 420 ft, total traverse = 2,100 ft, total ΣLat misclosure = +0.50 ft. Correction to this course's latitude?",
    "explanation": "C = −(+0.50) × (420/2100) = −0.10 ft.",
    "hint": "Bowditch lat correction = −(ΣLat error) × (course length / total length).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds207a",
        "choiceKey": "A",
        "text": "+0.10 ft",
        "isCorrect": false
      },
      {
        "id": "ds207b",
        "choiceKey": "B",
        "text": "−0.10 ft",
        "isCorrect": true
      },
      {
        "id": "ds207c",
        "choiceKey": "C",
        "text": "+0.25 ft",
        "isCorrect": false
      },
      {
        "id": "ds207d",
        "choiceKey": "D",
        "text": "−0.25 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c3"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "Bowditch lat correction = −(ΣLat error) × (course length / total length).",
        "C = −(+0.50) × (420/2100) = −0.10 ft.",
        "Check: Bowditch lat correction = −(ΣLat error) × (course length / total length)."
      ],
      "trap": "A common miss is choosing “+0.10 ft” or “+0.25 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “+0.10 ft” or “+0.25 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-08",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "Same course (420 ft of 2,100 ft total). If ΣDep misclosure = −0.30 ft, Bowditch correction to departure?",
    "explanation": "C = −(−0.30) × (420/2100) = +0.06 ft.",
    "hint": "Same formula, applied to departure.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds208a",
        "choiceKey": "A",
        "text": "+0.06 ft",
        "isCorrect": true
      },
      {
        "id": "ds208b",
        "choiceKey": "B",
        "text": "−0.06 ft",
        "isCorrect": false
      },
      {
        "id": "ds208c",
        "choiceKey": "C",
        "text": "+0.30 ft",
        "isCorrect": false
      },
      {
        "id": "ds208d",
        "choiceKey": "D",
        "text": "−0.30 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c3"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "Same formula, applied to departure.",
        "C = −(−0.30) × (420/2100) = +0.06 ft.",
        "Check: Same formula, applied to departure."
      ],
      "trap": "A common miss is choosing “−0.06 ft” or “+0.30 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “−0.06 ft” or “+0.30 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "DS2-09",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "If ΣLat = −0.80 ft and ΣDep = +0.60 ft, the closing line from computed endpoint to the true start lies in which quadrant?",
    "explanation": "Endpoint is SE of start. Closing line reverses: +0.80(N), −0.60(W) = NW.",
    "hint": "The closing line is the reverse of the error vector.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure)",
    "choices": [
      {
        "id": "ds209a",
        "choiceKey": "A",
        "text": "NE",
        "isCorrect": false
      },
      {
        "id": "ds209b",
        "choiceKey": "B",
        "text": "SE",
        "isCorrect": false
      },
      {
        "id": "ds209c",
        "choiceKey": "C",
        "text": "SW",
        "isCorrect": false
      },
      {
        "id": "ds209d",
        "choiceKey": "D",
        "text": "NW",
        "isCorrect": true
      }
    ],
    "conceptIds": [
      "c2",
      "c10"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure)",
      "steps": [
        "The closing line is the reverse of the error vector.",
        "Endpoint is SE of start. Closing line reverses: +0.80(N), −0.60(W) = NW.",
        "Check: The closing line is the reverse of the error vector."
      ],
      "trap": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “NE” or “SE” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Traverse Closure)"
  },
  {
    "id": "DS2-10",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which statement about traverse adjustment is most correct?",
    "explanation": "Bowditch distributes lat & dep corrections proportional to course length; used when angles and distances are of comparable quality.",
    "hint": "Compass Rule = Bowditch.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds210a",
        "choiceKey": "A",
        "text": "Bowditch is preferred when angles dominate and distances are rough",
        "isCorrect": false
      },
      {
        "id": "ds210b",
        "choiceKey": "B",
        "text": "Transit rule distributes corrections proportional to line length",
        "isCorrect": false
      },
      {
        "id": "ds210c",
        "choiceKey": "C",
        "text": "Bowditch distributes lat & dep corrections by line length; used when angles and distances are comparable quality",
        "isCorrect": true
      },
      {
        "id": "ds210d",
        "choiceKey": "D",
        "text": "Neither method conserves total correction to zero",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c3"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "Compass Rule = Bowditch.",
        "Bowditch distributes lat & dep corrections proportional to course length; used when angles and distances are of comparable quality.",
        "Check: Compass Rule = Bowditch."
      ],
      "trap": "A common miss is choosing “Bowditch is preferred when angles dominate and distances are rough” or “Transit rule distributes corrections proportional to line length” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Bowditch is preferred when angles dominate and distances are rough” or “Transit rule distributes corrections proportional to line length” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "DS3-01",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Road rises from Elev. 412.30 ft at Sta. 10+00 to 430.80 ft at Sta. 15+50. Grade (%)?",
    "explanation": "Rise = 18.50 ft, Run = 550 ft. Grade = 18.50/550 × 100 = 3.36%.",
    "hint": "Grade = (rise/run) × 100.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Grades & Slopes); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds301a",
        "choiceKey": "A",
        "text": "2.36%",
        "isCorrect": false
      },
      {
        "id": "ds301b",
        "choiceKey": "B",
        "text": "3.36%",
        "isCorrect": true
      },
      {
        "id": "ds301c",
        "choiceKey": "C",
        "text": "4.12%",
        "isCorrect": false
      },
      {
        "id": "ds301d",
        "choiceKey": "D",
        "text": "5.50%",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Grades & Slopes); NCEES FS Reference Handbook",
      "steps": [
        "Grade = (rise/run) × 100.",
        "Rise = 18.50 ft, Run = 550 ft. Grade = 18.50/550 × 100 = 3.36%.",
        "Check: Grade = (rise/run) × 100."
      ],
      "trap": "A common miss is choosing “2.36%” or “4.12%” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “2.36%” or “4.12%” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Grades & Slopes); NCEES FS Reference Handbook"
  },
  {
    "id": "DS3-02",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "A tangent has +1.80% grade. Elev. at Sta. 22+00 is 255.40 ft. Elev. at Sta. 25+50?",
    "explanation": "Distance = 350 ft. Rise = 0.018 × 350 = 6.30 ft. Elev = 255.40 + 6.30 = 261.70 ft.",
    "hint": "Multiply grade (as decimal) by distance.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Tangent Grades); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds302a",
        "choiceKey": "A",
        "text": "249.10 ft",
        "isCorrect": false
      },
      {
        "id": "ds302b",
        "choiceKey": "B",
        "text": "253.50 ft",
        "isCorrect": false
      },
      {
        "id": "ds302c",
        "choiceKey": "C",
        "text": "261.70 ft",
        "isCorrect": true
      },
      {
        "id": "ds302d",
        "choiceKey": "D",
        "text": "267.00 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Tangent Grades); NCEES FS Reference Handbook",
      "steps": [
        "Multiply grade (as decimal) by distance.",
        "Distance = 350 ft. Rise = 0.018 × 350 = 6.30 ft. Elev = 255.40 + 6.30 = 261.70 ft.",
        "Check: Multiply grade (as decimal) by distance."
      ],
      "trap": "A common miss is choosing “249.10 ft” or “253.50 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “249.10 ft” or “253.50 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Tangent Grades); NCEES FS Reference Handbook"
  },
  {
    "id": "DS3-03",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "Parabolic vertical curve: +3.0% to −1.5%, L = 600 ft. What are A and K?",
    "explanation": "A = g₂ − g₁ = −1.5 − 3.0 = −4.5%. |A| = 4.5. K = 600/4.5 = 133.3.",
    "hint": "A = g₂ − g₁; K = L/|A|.",
    "source": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
    "choices": [
      {
        "id": "ds303a",
        "choiceKey": "A",
        "text": "A=1.5, K=400",
        "isCorrect": false
      },
      {
        "id": "ds303b",
        "choiceKey": "B",
        "text": "A=4.5, K=133.3",
        "isCorrect": true
      },
      {
        "id": "ds303c",
        "choiceKey": "C",
        "text": "A=−4.5, K=600",
        "isCorrect": false
      },
      {
        "id": "ds303d",
        "choiceKey": "D",
        "text": "A=3.0, K=200",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
      "steps": [
        "A = g₂ − g₁; K = L/|A|.",
        "A = g₂ − g₁ = −1.5 − 3.0 = −4.5%. |A| = 4.5. K = 600/4.5 = 133.3.",
        "Check: A = g₂ − g₁; K = L/|A|."
      ],
      "trap": "A common miss is choosing “A=1.5, K=400” or “A=−4.5, K=600” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A=1.5, K=400” or “A=−4.5, K=600” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)"
  },
  {
    "id": "DS3-04",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Vertical curve: PVI at Sta. 48+20, L = 500 ft. What are PVC and PVT stations?",
    "explanation": "PVC = 48+20 − 2+50 = 45+70. PVT = 48+20 + 2+50 = 50+70.",
    "hint": "PVC = PVI − L/2; PVT = PVI + L/2.",
    "source": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
    "choices": [
      {
        "id": "ds304a",
        "choiceKey": "A",
        "text": "PVC 45+70, PVT 50+70",
        "isCorrect": true
      },
      {
        "id": "ds304b",
        "choiceKey": "B",
        "text": "PVC 46+20, PVT 50+20",
        "isCorrect": false
      },
      {
        "id": "ds304c",
        "choiceKey": "C",
        "text": "PVC 45+20, PVT 51+20",
        "isCorrect": false
      },
      {
        "id": "ds304d",
        "choiceKey": "D",
        "text": "PVC 43+20, PVT 53+20",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
      "steps": [
        "PVC = PVI − L/2; PVT = PVI + L/2.",
        "PVC = 48+20 − 2+50 = 45+70. PVT = 48+20 + 2+50 = 50+70.",
        "Check: PVC = PVI − L/2; PVT = PVI + L/2."
      ],
      "trap": "A common miss is choosing “PVC 46+20, PVT 50+20” or “PVC 45+20, PVT 51+20” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “PVC 46+20, PVT 50+20” or “PVC 45+20, PVT 51+20” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)"
  },
  {
    "id": "DS3-05",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "g₁=+2.4%, g₂=−1.6%, L=400 ft, PVI at Sta. 60+00, Elev. PVI = 512.00 ft. Find Elev. at PVC.",
    "explanation": "PVC is 200 ft before PVI on g₁ tangent. E_PVC = 512.00 − 0.024×200 = 507.20 ft.",
    "hint": "PVC elevation = PVI elev − g₁ × (L/2).",
    "source": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
    "choices": [
      {
        "id": "ds305a",
        "choiceKey": "A",
        "text": "507.20 ft",
        "isCorrect": true
      },
      {
        "id": "ds305b",
        "choiceKey": "B",
        "text": "516.80 ft",
        "isCorrect": false
      },
      {
        "id": "ds305c",
        "choiceKey": "C",
        "text": "512.00 ft",
        "isCorrect": false
      },
      {
        "id": "ds305d",
        "choiceKey": "D",
        "text": "509.60 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
      "steps": [
        "PVC elevation = PVI elev − g₁ × (L/2).",
        "PVC is 200 ft before PVI on g₁ tangent. E_PVC = 512.00 − 0.024×200 = 507.20 ft.",
        "Check: PVC elevation = PVI elev − g₁ × (L/2)."
      ],
      "trap": "A common miss is choosing “516.80 ft” or “512.00 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “516.80 ft” or “512.00 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)"
  },
  {
    "id": "DS3-06",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 5,
    "type": "single",
    "prompt": "Same curve as above. What is Elev. at Sta. 61+00? Use E(x) = E_PVC + g₁x + Ax²/(2L).",
    "explanation": "PVC at 58+00, x=300. A=−0.040. E = 507.20 + 0.024(300) + (−0.040)(90000)/800 = 507.20 + 7.20 − 4.50 = 509.90 ft.",
    "hint": "x is distance from PVC; A = g₂ − g₁ in decimal.",
    "source": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
    "choices": [
      {
        "id": "ds306a",
        "choiceKey": "A",
        "text": "509.90 ft",
        "isCorrect": true
      },
      {
        "id": "ds306b",
        "choiceKey": "B",
        "text": "510.70 ft",
        "isCorrect": false
      },
      {
        "id": "ds306c",
        "choiceKey": "C",
        "text": "511.70 ft",
        "isCorrect": false
      },
      {
        "id": "ds306d",
        "choiceKey": "D",
        "text": "512.70 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)",
      "steps": [
        "x is distance from PVC; A = g₂ − g₁ in decimal.",
        "PVC at 58+00, x=300. A=−0.040. E = 507.20 + 0.024(300) + (−0.040)(90000)/800 = 507.20 + 7.20 − 4.50 = 509.90 ft.",
        "Check: x is distance from PVC; A = g₂ − g₁ in decimal."
      ],
      "trap": "A common miss is choosing “510.70 ft” or “511.70 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “510.70 ft” or “511.70 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Parabolic Vertical Curves; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25)"
  },
  {
    "id": "DS3-07",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Pavement has 2.0% cross slope over a 12-ft lane. What is the drop from crown to edge?",
    "explanation": "Drop = 0.02 × 12 = 0.24 ft.",
    "hint": "Drop = slope × width.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Roadway Cross Slopes); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds307a",
        "choiceKey": "A",
        "text": "0.12 ft",
        "isCorrect": false
      },
      {
        "id": "ds307b",
        "choiceKey": "B",
        "text": "0.24 ft",
        "isCorrect": true
      },
      {
        "id": "ds307c",
        "choiceKey": "C",
        "text": "0.48 ft",
        "isCorrect": false
      },
      {
        "id": "ds307d",
        "choiceKey": "D",
        "text": "1.20 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Roadway Cross Slopes); NCEES FS Reference Handbook",
      "steps": [
        "Drop = slope × width.",
        "Drop = 0.02 × 12 = 0.24 ft.",
        "Check: Drop = slope × width."
      ],
      "trap": "A common miss is choosing “0.12 ft” or “0.48 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.12 ft” or “0.48 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 25 — Roadway Cross Slopes); NCEES FS Reference Handbook"
  },
  {
    "id": "DS3-08",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Two stations 100 ft apart. Fill areas: 220 sf and 340 sf. Estimate fill volume (average end area).",
    "explanation": "Avg = (220+340)/2 = 280 sf. Volume = 280 × 100 = 28,000 cf ÷ 27 ≈ 1,037 cy.",
    "hint": "V = (A₁+A₂)/2 × L; divide by 27 for cubic yards.",
    "source": "NCEES FS Reference Handbook — Earthwork Volumes (Average End Area); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)",
    "choices": [
      {
        "id": "ds308a",
        "choiceKey": "A",
        "text": "1,037 cy",
        "isCorrect": true
      },
      {
        "id": "ds308b",
        "choiceKey": "B",
        "text": "1,037 cf",
        "isCorrect": false
      },
      {
        "id": "ds308c",
        "choiceKey": "C",
        "text": "2,074 cy",
        "isCorrect": false
      },
      {
        "id": "ds308d",
        "choiceKey": "D",
        "text": "560 cy",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Earthwork Volumes (Average End Area); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)",
      "steps": [
        "V = (A₁+A₂)/2 × L; divide by 27 for cubic yards.",
        "Avg = (220+340)/2 = 280 sf. Volume = 280 × 100 = 28,000 cf ÷ 27 ≈ 1,037 cy.",
        "Check: V = (A₁+A₂)/2 × L; divide by 27 for cubic yards."
      ],
      "trap": "A common miss is choosing “1,037 cf” or “2,074 cy” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1,037 cf” or “2,074 cy” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Earthwork Volumes (Average End Area); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)"
  },
  {
    "id": "DS3-09",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Fill side slopes 2H:1V, centerline fill depth 6 ft, roadbed top width 32 ft. Cross-sectional fill area (level ground)?",
    "explanation": "Side run = 2×6 = 12 ft each. Bottom = 32+12+12 = 56 ft. Trap area = (32+56)/2 × 6 = 264 sf.",
    "hint": "Bottom width = top + 2×(slope ratio × depth).",
    "source": "NCEES FS Reference Handbook — Earthwork Cross-Section Area; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)",
    "choices": [
      {
        "id": "ds309a",
        "choiceKey": "A",
        "text": "192 sf",
        "isCorrect": false
      },
      {
        "id": "ds309b",
        "choiceKey": "B",
        "text": "264 sf",
        "isCorrect": true
      },
      {
        "id": "ds309c",
        "choiceKey": "C",
        "text": "336 sf",
        "isCorrect": false
      },
      {
        "id": "ds309d",
        "choiceKey": "D",
        "text": "408 sf",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Earthwork Cross-Section Area; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)",
      "steps": [
        "Bottom width = top + 2×(slope ratio × depth).",
        "Side run = 2×6 = 12 ft each. Bottom = 32+12+12 = 56 ft. Trap area = (32+56)/2 × 6 = 264 sf.",
        "Check: Bottom width = top + 2×(slope ratio × depth)."
      ],
      "trap": "A common miss is choosing “192 sf” or “336 sf” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “192 sf” or “336 sf” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Earthwork Cross-Section Area; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26)"
  },
  {
    "id": "DS3-10",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Project needs 9,000 compacted cy. Borrow shrink = 10%. How many borrow cy needed?",
    "explanation": "Compacted = 90% of borrow. 9,000/0.90 = 10,000 bcy.",
    "hint": "V_borrow = V_compacted / (1 − shrink).",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26 — Earthwork Shrinkage & Swell); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ds310a",
        "choiceKey": "A",
        "text": "8,100 bcy",
        "isCorrect": false
      },
      {
        "id": "ds310b",
        "choiceKey": "B",
        "text": "9,900 bcy",
        "isCorrect": false
      },
      {
        "id": "ds310c",
        "choiceKey": "C",
        "text": "10,000 bcy",
        "isCorrect": true
      },
      {
        "id": "ds310d",
        "choiceKey": "D",
        "text": "11,100 bcy",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26 — Earthwork Shrinkage & Swell); NCEES FS Reference Handbook",
      "steps": [
        "V_borrow = V_compacted / (1 − shrink).",
        "Compacted = 90% of borrow. 9,000/0.90 = 10,000 bcy.",
        "Check: V_borrow = V_compacted / (1 − shrink)."
      ],
      "trap": "A common miss is choosing “8,100 bcy” or “9,900 bcy” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “8,100 bcy” or “9,900 bcy” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 26 — Earthwork Shrinkage & Swell); NCEES FS Reference Handbook"
  },
  {
    "id": "OR-01",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 1,
    "type": "single",
    "prompt": "Which two primary sources are authoritative for Oregon licensure and surveying practice?",
    "explanation": "ORS (Oregon Revised Statutes) and OAR (Oregon Administrative Rules) are the two authoritative sources.",
    "hint": "Oregon practice authority is split between the statutes and the administrative rules.",
    "source": "ORS 672; OAR 820",
    "citation": "ORS 672; OAR 820",
    "choices": [
      {
        "id": "or01a",
        "choiceKey": "A",
        "text": "OSHA regulations and county surveyor preferences",
        "isCorrect": false
      },
      {
        "id": "or01b",
        "choiceKey": "B",
        "text": "ORS (statutes) and OAR (administrative rules)",
        "isCorrect": true
      },
      {
        "id": "or01c",
        "choiceKey": "C",
        "text": "USGS quad maps and FEMA flood maps",
        "isCorrect": false
      },
      {
        "id": "or01d",
        "choiceKey": "D",
        "text": "AIA contract documents and the IBC",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672; OAR 820",
      "steps": [
        "Separate the Oregon statutes from the board rules before you consider a textbook or county map.",
        "ORS (Oregon Revised Statutes) and OAR (Oregon Administrative Rules) are the two authoritative sources.",
        "Primary practice authority is ORS plus OAR. Study aids can explain them; they do not replace them."
      ],
      "trap": "Treating a secondary guide as one of the two primary sources for Oregon practice."
    },
    "trapNote": "Treating a secondary guide as one of the two primary sources for Oregon practice."
  },
  {
    "id": "OR-02",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "What OAR chapter number governs the practice of land surveying in Oregon?",
    "explanation": "OAR Chapter 820 contains the rules governing engineering and land surveying practice, administered by OSBEELS.",
    "hint": "Land-surveying practice rules sit in the OAR chapter administered by OSBEELS, not in ORS 92.",
    "source": "OAR 820",
    "citation": "OAR 820",
    "choices": [
      {
        "id": "or02a",
        "choiceKey": "A",
        "text": "OAR 820",
        "isCorrect": true
      },
      {
        "id": "or02b",
        "choiceKey": "B",
        "text": "OAR 672",
        "isCorrect": false
      },
      {
        "id": "or02c",
        "choiceKey": "C",
        "text": "OAR 209",
        "isCorrect": false
      },
      {
        "id": "or02d",
        "choiceKey": "D",
        "text": "OAR 390",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OAR 820",
      "steps": [
        "Look in the Oregon Administrative Rules for the chapter OSBEELS uses for professional practice, not an ORS chapter with a similar number.",
        "OAR Chapter 820 contains the rules governing engineering and land surveying practice, administered by OSBEELS.",
        "Confirm the chapter on the OAR tab: surveying practice rules are 820. ORS 92, 209, and 672 are statutes, not this OAR chapter."
      ],
      "trap": "Choosing 672 or 209 because those numbers appear in the licensing and county-surveyor statutes."
    },
    "trapNote": "Choosing 672 or 209 because those numbers appear in the licensing and county-surveyor statutes.",
    "lookupAuthorityId": "oar-820"
  },
  {
    "id": "OR-03",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "On an open-book Oregon exam, what is the best way to use your ORS/OAR printouts?",
    "explanation": "Use them to confirm wording and citations for answers you already roughly know — retrieval speed is key.",
    "hint": "Use the printouts to confirm wording and citations you already roughly know, not to learn the topic cold.",
    "source": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "citation": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "choices": [
      {
        "id": "or03a",
        "choiceKey": "A",
        "text": "Read them for the first time during the exam",
        "isCorrect": false
      },
      {
        "id": "or03b",
        "choiceKey": "B",
        "text": "Only rely on memory",
        "isCorrect": false
      },
      {
        "id": "or03c",
        "choiceKey": "C",
        "text": "Confirm wording and citations when you already know where to look",
        "isCorrect": true
      },
      {
        "id": "or03d",
        "choiceKey": "D",
        "text": "Write full-page explanations for every answer",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
      "steps": [
        "Retrieval speed is what matters on exam day.",
        "Use them to confirm wording and citations for answers you already roughly know — retrieval speed is key.",
        "Check: Use the printouts to confirm wording and citations you already roughly know, not to learn the topic cold."
      ],
      "trap": "A common miss is choosing “Read them for the first time during the exam” or “Only rely on memory” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Read them for the first time during the exam” or “Only rely on memory” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-04",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which is the correct Oregon source for official OAR text?",
    "explanation": "The Oregon Secretary of State website (secure.sos.state.or.us) hosts the official OAR database.",
    "hint": "Official Oregon administrative rules are published by the Secretary of State, not a private reprint.",
    "source": "ORS 183.360 (Oregon Secretary of State Administrative Rules Publication); OAR Chapter 820",
    "citation": "ORS 183.360 (Oregon Secretary of State Administrative Rules Publication); OAR Chapter 820",
    "choices": [
      {
        "id": "or04a",
        "choiceKey": "A",
        "text": "Wikipedia",
        "isCorrect": false
      },
      {
        "id": "or04b",
        "choiceKey": "B",
        "text": "secure.sos.state.or.us (OR Secretary of State)",
        "isCorrect": true
      },
      {
        "id": "or04c",
        "choiceKey": "C",
        "text": "Random PDF on a forum",
        "isCorrect": false
      },
      {
        "id": "or04d",
        "choiceKey": "D",
        "text": "A screenshot someone texted you",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 183.360 (Oregon Secretary of State Administrative Rules Publication); OAR Chapter 820",
      "steps": [
        "Official government source.",
        "The Oregon Secretary of State website (secure.sos.state.or.us) hosts the official OAR database.",
        "Check: Official Oregon administrative rules are published by the Secretary of State, not a private reprint."
      ],
      "trap": "A common miss is choosing “Wikipedia” or “Random PDF on a forum” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Wikipedia” or “Random PDF on a forum” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-05",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Why do ORS/OAR questions feel unfair to many Oregon exam takers?",
    "explanation": "They require exact statutory wording and there is limited time to find the right section.",
    "hint": "It is about retrieval speed under pressure.",
    "source": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "citation": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "choices": [
      {
        "id": "or05a",
        "choiceKey": "A",
        "text": "They are trick questions with no correct answers",
        "isCorrect": false
      },
      {
        "id": "or05b",
        "choiceKey": "B",
        "text": "They require exact wording with limited lookup time",
        "isCorrect": true
      },
      {
        "id": "or05c",
        "choiceKey": "C",
        "text": "They are all math problems",
        "isCorrect": false
      },
      {
        "id": "or05d",
        "choiceKey": "D",
        "text": "They are all federal PLSS questions",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
      "steps": [
        "It is about retrieval speed under pressure.",
        "They require exact statutory wording and there is limited time to find the right section.",
        "Check: It is about retrieval speed under pressure."
      ],
      "trap": "A common miss is choosing “They are trick questions with no correct answers” or “They are all math problems” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “They are trick questions with no correct answers” or “They are all math problems” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-06",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "PLSO recommends bringing printed statutes/rules matching the exam syllabus. What is the most important attached instruction?",
    "explanation": "Statutes and rules change — always bring the CURRENT edition.",
    "hint": "Bring the current edition of the statutes and rules that match the exam syllabus.",
    "source": "OSBEELS Oregon-Specific Land Surveying Examination Reference Guide; ORS Ch. 92, 93, 209, 368, 672 & OAR Ch. 820",
    "citation": "OSBEELS Oregon-Specific Land Surveying Examination Reference Guide; ORS Ch. 92, 93, 209, 368, 672 & OAR Ch. 820",
    "choices": [
      {
        "id": "or06a",
        "choiceKey": "A",
        "text": "Make sure the version is CURRENT",
        "isCorrect": true
      },
      {
        "id": "or06b",
        "choiceKey": "B",
        "text": "Highlight everything",
        "isCorrect": false
      },
      {
        "id": "or06c",
        "choiceKey": "C",
        "text": "Bind in leather",
        "isCorrect": false
      },
      {
        "id": "or06d",
        "choiceKey": "D",
        "text": "Remove tables of contents",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OSBEELS Oregon-Specific Land Surveying Examination Reference Guide; ORS Ch. 92, 93, 209, 368, 672 & OAR Ch. 820",
      "steps": [
        "Laws change. Outdated printouts can cost you points.",
        "Statutes and rules change — always bring the CURRENT edition.",
        "Check: Bring the current edition of the statutes and rules that match the exam syllabus."
      ],
      "trap": "A common miss is choosing “Highlight everything” or “Bind in leather” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Highlight everything” or “Bind in leather” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-07",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "You see a question asking for a specific ORS/OAR reference but don't remember the number. Fastest move?",
    "explanation": "Use the OAR 820 table of contents as your search engine — scan headings for the relevant topic.",
    "hint": "If you do not remember the ORS or OAR number, scan the table of contents for the topic heading.",
    "source": "OAR 820 (OSBEELS Administrative Rules Table of Contents)",
    "citation": "OAR 820 (OSBEELS Administrative Rules Table of Contents)",
    "choices": [
      {
        "id": "or07a",
        "choiceKey": "A",
        "text": "Panic",
        "isCorrect": false
      },
      {
        "id": "or07b",
        "choiceKey": "B",
        "text": "Jump to OAR 820 chapter index/TOC and scan headings",
        "isCorrect": true
      },
      {
        "id": "or07c",
        "choiceKey": "C",
        "text": "Search Google on the exam computer",
        "isCorrect": false
      },
      {
        "id": "or07d",
        "choiceKey": "D",
        "text": "Skip the question permanently",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OAR 820 (OSBEELS Administrative Rules Table of Contents)",
      "steps": [
        "Use the table of contents as your search engine.",
        "Use the OAR 820 table of contents as your search engine — scan headings for the relevant topic.",
        "Check: If you do not remember the ORS or OAR number, scan the table of contents for the topic heading."
      ],
      "trap": "A common miss is choosing “Panic” or “Search Google on the exam computer” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Panic” or “Search Google on the exam computer” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "oar-820"
  },
  {
    "id": "OR-08",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Where does OSBEELS host the official Oregon-Specific Land Surveying exam syllabus?",
    "explanation": "The syllabus PDF is available on the Oregon.gov OSBEELS licensing exam information page.",
    "hint": "The official Oregon-specific exam syllabus is posted on the OSBEELS pages at Oregon.gov.",
    "source": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "citation": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
    "choices": [
      {
        "id": "or08a",
        "choiceKey": "A",
        "text": "The Oregon.gov OSBEELS site",
        "isCorrect": true
      },
      {
        "id": "or08b",
        "choiceKey": "B",
        "text": "Reddit",
        "isCorrect": false
      },
      {
        "id": "or08c",
        "choiceKey": "C",
        "text": "A private Discord",
        "isCorrect": false
      },
      {
        "id": "or08d",
        "choiceKey": "D",
        "text": "Your county intranet",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus (OAR 820-010)",
      "steps": [
        "Official .gov source.",
        "The syllabus PDF is available on the Oregon.gov OSBEELS licensing exam information page.",
        "Check: The official Oregon-specific exam syllabus is posted on the OSBEELS pages at Oregon.gov."
      ],
      "trap": "A common miss is choosing “Reddit” or “A private Discord” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Reddit” or “A private Discord” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-09",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92, what is a \"lawfully established unit of land\"?",
    "explanation": "A lot or parcel created pursuant to ORS 92.010–92.192, or created in compliance with applicable planning/zoning/subdivision ordinances, or by deed if no such ordinances existed.",
    "hint": "ORS 92 defines a lawfully established unit of land in the definitions section, before the plat rules.",
    "source": "ORS 92.010(3)(a)",
    "citation": "ORS 92.010(3)(a)",
    "choices": [
      {
        "id": "or09a",
        "choiceKey": "A",
        "text": "Any piece of land with a tax account number",
        "isCorrect": false
      },
      {
        "id": "or09b",
        "choiceKey": "B",
        "text": "A lot/parcel created under ORS 92.010–92.192 or in compliance with applicable ordinances",
        "isCorrect": true
      },
      {
        "id": "or09c",
        "choiceKey": "C",
        "text": "Any land described in a deed regardless of ordinances",
        "isCorrect": false
      },
      {
        "id": "or09d",
        "choiceKey": "D",
        "text": "Land that has been surveyed by a PLS within the last 10 years",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.010(3)(a)",
      "steps": [
        "Check the definitions section of ORS 92.",
        "A lot or parcel created pursuant to ORS 92.010–92.192, or created in compliance with applicable planning/zoning/subdivision ordinances, or by deed if no such ordinances existed.",
        "Check: ORS 92 defines a lawfully established unit of land in the definitions section, before the plat rules."
      ],
      "trap": "A common miss is choosing “Any piece of land with a tax account number” or “Any land described in a deed regardless of ordinances” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Any piece of land with a tax account number” or “Any land described in a deed regardless of ordinances” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-10",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which ORS section requires city or county approval before creating a street or road for subdividing land?",
    "explanation": "ORS 92.014 prohibits creating a street/road for subdivision/partition without city or county approval.",
    "hint": "Early in ORS 92 — before the plat requirements.",
    "source": "ORS 92.014",
    "citation": "ORS 92.014",
    "choices": [
      {
        "id": "or10a",
        "choiceKey": "A",
        "text": "ORS 92.050",
        "isCorrect": false
      },
      {
        "id": "or10b",
        "choiceKey": "B",
        "text": "ORS 92.014",
        "isCorrect": true
      },
      {
        "id": "or10c",
        "choiceKey": "C",
        "text": "ORS 92.100",
        "isCorrect": false
      },
      {
        "id": "or10d",
        "choiceKey": "D",
        "text": "ORS 209.250",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.014",
      "steps": [
        "Early in ORS 92 — before the plat requirements.",
        "ORS 92.014 prohibits creating a street/road for subdivision/partition without city or county approval.",
        "Check: Early in ORS 92 — before the plat requirements."
      ],
      "trap": "A common miss is choosing “ORS 92.050” or “ORS 92.100” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 92.050” or “ORS 92.100” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-11",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Before a tentative plan is approved, what does ORS 92.016 restrict?",
    "explanation": "ORS 92.016 prohibits the sale of or negotiation to sell any lot or parcel in the subdivision/partition before the tentative plan is approved.",
    "hint": "ORS 92.016 restricts selling or negotiating to sell lots before the tentative plan is approved.",
    "source": "ORS 92.016",
    "citation": "ORS 92.016",
    "choices": [
      {
        "id": "or11a",
        "choiceKey": "A",
        "text": "Filing the survey with the county",
        "isCorrect": false
      },
      {
        "id": "or11b",
        "choiceKey": "B",
        "text": "Sale of or negotiation to sell lots/parcels",
        "isCorrect": true
      },
      {
        "id": "or11c",
        "choiceKey": "C",
        "text": "Placing monuments on the ground",
        "isCorrect": false
      },
      {
        "id": "or11d",
        "choiceKey": "D",
        "text": "Hiring a registered surveyor",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.016",
      "steps": [
        "Read ORS 92.016 for what a developer may not do with lots before the tentative plan is approved.",
        "ORS 92.016 prohibits the sale of or negotiation to sell any lot or parcel in the subdivision/partition before the tentative plan is approved.",
        "The restriction is on selling or negotiating to sell lots or parcels, not on hiring a surveyor or preparing the tentative plan."
      ],
      "trap": "Confusing the pre-approval sale ban with a later recording or monumentation step."
    },
    "trapNote": "Confusing the pre-approval sale ban with a later recording or monumentation step.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-12",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "ORS 92.025 prohibits what activity prior to the recording of a plat?",
    "explanation": "No person may sell any lot or parcel in a subdivision or partition until the plat has been recorded.",
    "hint": "Similar to 92.016 but the trigger is recording, not just approval.",
    "source": "ORS 92.025",
    "citation": "ORS 92.025",
    "choices": [
      {
        "id": "or12a",
        "choiceKey": "A",
        "text": "Surveying the property",
        "isCorrect": false
      },
      {
        "id": "or12b",
        "choiceKey": "B",
        "text": "Sale of a lot or parcel before the plat is recorded",
        "isCorrect": true
      },
      {
        "id": "or12c",
        "choiceKey": "C",
        "text": "Grading the road",
        "isCorrect": false
      },
      {
        "id": "or12d",
        "choiceKey": "D",
        "text": "Applying for a building permit",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.025",
      "steps": [
        "Similar to 92.016 but the trigger is recording, not just approval.",
        "No person may sell any lot or parcel in a subdivision or partition until the plat has been recorded.",
        "Check: Similar to 92.016 but the trigger is recording, not just approval."
      ],
      "trap": "A common miss is choosing “Surveying the property” or “Grading the road” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Surveying the property” or “Grading the road” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-13",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which ORS section covers the application and tentative plan process for subdivisions and partitions?",
    "explanation": "ORS 92.040 governs the application for approval of a subdivision or partition.",
    "hint": "After the prohibition sections, look for the application process.",
    "source": "ORS 92.040",
    "citation": "ORS 92.040",
    "choices": [
      {
        "id": "or13a",
        "choiceKey": "A",
        "text": "ORS 92.040",
        "isCorrect": true
      },
      {
        "id": "or13b",
        "choiceKey": "B",
        "text": "ORS 92.070",
        "isCorrect": false
      },
      {
        "id": "or13c",
        "choiceKey": "C",
        "text": "ORS 92.120",
        "isCorrect": false
      },
      {
        "id": "or13d",
        "choiceKey": "D",
        "text": "ORS 92.025",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.040",
      "steps": [
        "After the prohibition sections, look for the application process.",
        "ORS 92.040 governs the application for approval of a subdivision or partition.",
        "Check: After the prohibition sections, look for the application process."
      ],
      "trap": "A common miss is choosing “ORS 92.070” or “ORS 92.120” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 92.070” or “ORS 92.120” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-14",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92.050, what accuracy standard must a subdivision/partition survey achieve?",
    "explanation": "Measurements must be accurate to within 1/10 of a foot or 1/10,000 of the distance shown, whichever is greater.",
    "hint": "Two-part tolerance: absolute and relative.",
    "source": "ORS 92.050(2)",
    "citation": "ORS 92.050(2)",
    "choices": [
      {
        "id": "or14a",
        "choiceKey": "A",
        "text": "1/100 ft or 1/1,000 of distance",
        "isCorrect": false
      },
      {
        "id": "or14b",
        "choiceKey": "B",
        "text": "1/10 ft or 1/10,000 of distance, whichever is greater",
        "isCorrect": true
      },
      {
        "id": "or14c",
        "choiceKey": "C",
        "text": "1/100 ft or 1/100,000 of distance",
        "isCorrect": false
      },
      {
        "id": "or14d",
        "choiceKey": "D",
        "text": "There is no statutory accuracy standard",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.050(2)",
      "steps": [
        "Two-part tolerance: absolute and relative.",
        "Measurements must be accurate to within 1/10 of a foot or 1/10,000 of the distance shown, whichever is greater.",
        "Check: Two-part tolerance: absolute and relative."
      ],
      "trap": "A common miss is choosing “1/100 ft or 1/1,000 of distance” or “1/100 ft or 1/100,000 of distance” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1/100 ft or 1/1,000 of distance” or “1/100 ft or 1/100,000 of distance” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-15",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92.060, what must mark the initial point (point of beginning) of a plat?",
    "explanation": "The initial point must be on the exterior boundary and marked with galvanized iron pipe (≥¾\" ID, 30\" long) or iron/steel rod (≥⅝\" least dimension, 30\" long).",
    "hint": "ORS 92.060 specifies the pipe or rod, and the minimum length, required at the plat initial point.",
    "source": "ORS 92.060(1)",
    "citation": "ORS 92.060(1)",
    "choices": [
      {
        "id": "or15a",
        "choiceKey": "A",
        "text": "A wooden stake with flagging",
        "isCorrect": false
      },
      {
        "id": "or15b",
        "choiceKey": "B",
        "text": "Galvanized iron pipe (≥¾\" ID, 30\" long) or iron/steel rod (≥⅝\", 30\" long)",
        "isCorrect": true
      },
      {
        "id": "or15c",
        "choiceKey": "C",
        "text": "Any durable monument the surveyor chooses",
        "isCorrect": false
      },
      {
        "id": "or15d",
        "choiceKey": "D",
        "text": "A brass disk set in concrete",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.060(1)",
      "steps": [
        "Open ORS 92.060 and note both the monument material and the minimum length at the plat initial point.",
        "The initial point must be on the exterior boundary and marked with galvanized iron pipe (≥¾\" ID, 30\" long) or iron/steel rod (≥⅝\" least dimension, 30\" long).",
        "The initial point must sit on the exterior boundary and meet the pipe or rod size and 30-inch length in the statute."
      ],
      "trap": "Accepting a short rebar, a wooden hub, or a brass disk that the statute does not list for the initial point."
    },
    "trapNote": "Accepting a short rebar, a wooden hub, or a brass disk that the statute does not list for the initial point.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-16",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "What must the surveyor's certificate on a plat certify per ORS 92.070?",
    "explanation": "That the surveyor has correctly surveyed and marked with proper monuments the land as represented, placed the initial point monument per ORS 92.060, and accurately described the tract by metes and bounds.",
    "hint": "Three things: surveyed correctly, monuments set, tract described.",
    "source": "ORS 92.070(1)",
    "citation": "ORS 92.070(1)",
    "choices": [
      {
        "id": "or16a",
        "choiceKey": "A",
        "text": "Only that the plat is drawn to scale",
        "isCorrect": false
      },
      {
        "id": "or16b",
        "choiceKey": "B",
        "text": "That the land was correctly surveyed, properly monumented, and the tract accurately described",
        "isCorrect": true
      },
      {
        "id": "or16c",
        "choiceKey": "C",
        "text": "That all property owners have been notified",
        "isCorrect": false
      },
      {
        "id": "or16d",
        "choiceKey": "D",
        "text": "That environmental review has been completed",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.070(1)",
      "steps": [
        "Three things: surveyed correctly, monuments set, tract described.",
        "That the surveyor has correctly surveyed and marked with proper monuments the land as represented, placed the initial point monument per ORS 92.060, and accurately described the tract by metes and bounds.",
        "Check: Three things: surveyed correctly, monuments set, tract described."
      ],
      "trap": "A common miss is choosing “Only that the plat is drawn to scale” or “That all property owners have been notified” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only that the plat is drawn to scale” or “That all property owners have been notified” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-17",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92.075, what instrument is required to subdivide or partition property?",
    "explanation": "A \"declaration\" — the instrument by which the subdivision or partition plat is created — must be filed.",
    "hint": "The \"declaration\" is defined in ORS 92.010(2).",
    "source": "ORS 92.075",
    "citation": "ORS 92.075",
    "choices": [
      {
        "id": "or17a",
        "choiceKey": "A",
        "text": "A warranty deed",
        "isCorrect": false
      },
      {
        "id": "or17b",
        "choiceKey": "B",
        "text": "A declaration",
        "isCorrect": true
      },
      {
        "id": "or17c",
        "choiceKey": "C",
        "text": "A title insurance policy",
        "isCorrect": false
      },
      {
        "id": "or17d",
        "choiceKey": "D",
        "text": "A quit-claim deed",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.075",
      "steps": [
        "The \"declaration\" is defined in ORS 92.010(2).",
        "A \"declaration\" — the instrument by which the subdivision or partition plat is created — must be filed.",
        "Check: The \"declaration\" is defined in ORS 92.010(2)."
      ],
      "trap": "A common miss is choosing “A warranty deed” or “A title insurance policy” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A warranty deed” or “A title insurance policy” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-18",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which ORS section governs preparation of the plat itself?",
    "explanation": "ORS 92.080 covers plat preparation requirements.",
    "hint": "Follows the declaration (ORS 92.075) section.",
    "source": "ORS 92.080",
    "citation": "ORS 92.080",
    "choices": [
      {
        "id": "or18a",
        "choiceKey": "A",
        "text": "ORS 92.080",
        "isCorrect": true
      },
      {
        "id": "or18b",
        "choiceKey": "B",
        "text": "ORS 92.050",
        "isCorrect": false
      },
      {
        "id": "or18c",
        "choiceKey": "C",
        "text": "ORS 92.120",
        "isCorrect": false
      },
      {
        "id": "or18d",
        "choiceKey": "D",
        "text": "ORS 209.250",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.080",
      "steps": [
        "Follows the declaration (ORS 92.075) section.",
        "ORS 92.080 covers plat preparation requirements.",
        "Check: Follows the declaration (ORS 92.075) section."
      ],
      "trap": "A common miss is choosing “ORS 92.050” or “ORS 92.120” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 92.050” or “ORS 92.120” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-19",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92.100, who must approve a subdivision or partition plat before it can be recorded?",
    "explanation": "The city or county surveyor must approve the plat, then the county assessor and governing body.",
    "hint": "Multiple approvals required — surveyor first.",
    "source": "ORS 92.100",
    "citation": "ORS 92.100",
    "choices": [
      {
        "id": "or19a",
        "choiceKey": "A",
        "text": "Only the property owner",
        "isCorrect": false
      },
      {
        "id": "or19b",
        "choiceKey": "B",
        "text": "City/county surveyor, county assessor, and governing body",
        "isCorrect": true
      },
      {
        "id": "or19c",
        "choiceKey": "C",
        "text": "Only OSBEELS",
        "isCorrect": false
      },
      {
        "id": "or19d",
        "choiceKey": "D",
        "text": "The state land board",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.100",
      "steps": [
        "Multiple approvals required — surveyor first.",
        "The city or county surveyor must approve the plat, then the county assessor and governing body.",
        "Check: Multiple approvals required — surveyor first."
      ],
      "trap": "A common miss is choosing “Only the property owner” or “Only OSBEELS” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only the property owner” or “Only OSBEELS” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-20",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which ORS section addresses the recording of plats with the county clerk?",
    "explanation": "ORS 92.120 governs recording requirements for plats.",
    "hint": "The last step in the plat process — recording.",
    "source": "ORS 92.120",
    "citation": "ORS 92.120",
    "choices": [
      {
        "id": "or20a",
        "choiceKey": "A",
        "text": "ORS 92.120",
        "isCorrect": true
      },
      {
        "id": "or20b",
        "choiceKey": "B",
        "text": "ORS 92.080",
        "isCorrect": false
      },
      {
        "id": "or20c",
        "choiceKey": "C",
        "text": "ORS 92.060",
        "isCorrect": false
      },
      {
        "id": "or20d",
        "choiceKey": "D",
        "text": "ORS 92.014",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.120",
      "steps": [
        "The last step in the plat process — recording.",
        "ORS 92.120 governs recording requirements for plats.",
        "Check: The last step in the plat process — recording."
      ],
      "trap": "A common miss is choosing “ORS 92.080” or “ORS 92.060” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 92.080” or “ORS 92.060” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-21",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 209.250, within how many days must a surveyor file a survey map with the county surveyor after establishing a boundary monument?",
    "explanation": "A surveyor must submit a permanent map to the county surveyor within 45 days of establishing or reestablishing a boundary monument.",
    "hint": "Less than two months.",
    "source": "ORS 209.250(1)",
    "citation": "ORS 209.250(1)",
    "choices": [
      {
        "id": "or21a",
        "choiceKey": "A",
        "text": "30 days",
        "isCorrect": false
      },
      {
        "id": "or21b",
        "choiceKey": "B",
        "text": "45 days",
        "isCorrect": true
      },
      {
        "id": "or21c",
        "choiceKey": "C",
        "text": "60 days",
        "isCorrect": false
      },
      {
        "id": "or21d",
        "choiceKey": "D",
        "text": "90 days",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250(1)",
      "steps": [
        "Less than two months.",
        "A surveyor must submit a permanent map to the county surveyor within 45 days of establishing or reestablishing a boundary monument.",
        "Check: Less than two months."
      ],
      "trap": "A common miss is choosing “30 days” or “60 days” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “30 days” or “60 days” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR-22",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Per ORS 92.060(6), must partition monuments be set before or after the plat is recorded?",
    "explanation": "All monuments on the exterior boundary and all parcel corner monuments of partitions must be set BEFORE the partition plat is offered for recording.",
    "hint": "Partitions are stricter than subdivisions on this point.",
    "source": "ORS 92.060(6)",
    "citation": "ORS 92.060(6)",
    "choices": [
      {
        "id": "or22a",
        "choiceKey": "A",
        "text": "Before — all exterior and parcel corners must be set before recording",
        "isCorrect": true
      },
      {
        "id": "or22b",
        "choiceKey": "B",
        "text": "After — they can be set within 1 year of recording",
        "isCorrect": false
      },
      {
        "id": "or22c",
        "choiceKey": "C",
        "text": "Only exterior corners must be set; interior can be deferred",
        "isCorrect": false
      },
      {
        "id": "or22d",
        "choiceKey": "D",
        "text": "No monuments are required for partitions",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.060(6)",
      "steps": [
        "Partitions are stricter than subdivisions on this point.",
        "All monuments on the exterior boundary and all parcel corner monuments of partitions must be set BEFORE the partition plat is offered for recording.",
        "Check: Partitions are stricter than subdivisions on this point."
      ],
      "trap": "A common miss is choosing “After — they can be set within 1 year of recording” or “Only exterior corners must be set; interior can be deferred” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “After — they can be set within 1 year of recording” or “Only exterior corners must be set; interior can be deferred” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "PLSS-01",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "What legal effect does monumentation of an original survey corner have, even if technical errors later surface?",
    "explanation": "Original monuments remain fixed in law; courts prioritize evidence of original positions over later-discovered technical errors.",
    "hint": "An original monument stays fixed in law even if a later measurement finds a technical error.",
    "source": "2009 BLM Manual § 4-2, § 6-11 (Original Monuments Control)",
    "choices": [
      {
        "id": "plss01a",
        "choiceKey": "A",
        "text": "The corner must be resurveyed and corrected",
        "isCorrect": false
      },
      {
        "id": "plss01b",
        "choiceKey": "B",
        "text": "The corner remains fixed in law regardless of technical errors",
        "isCorrect": true
      },
      {
        "id": "plss01c",
        "choiceKey": "C",
        "text": "The corner is void and must be abandoned",
        "isCorrect": false
      },
      {
        "id": "plss01d",
        "choiceKey": "D",
        "text": "Only GPS coordinates determine the correct position",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1a",
      "c15"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 4-2, § 6-11 (Original Monuments Control)",
      "steps": [
        "Ask whether the original monument still controls even if a later measurement finds a technical error.",
        "Original monuments remain fixed in law; courts prioritize evidence of original positions over later-discovered technical errors.",
        "Original corners stay fixed in law. A later, more precise measurement does not move an original monument."
      ],
      "trap": "Moving an original corner to a computed coordinate because a resurvey found a technical discrepancy."
    },
    "trapNote": "Moving an original corner to a computed coordinate because a resurvey found a technical discrepancy.",
    "citation": "2009 BLM Manual § 4-2, § 6-11 (Original Monuments Control)"
  },
  {
    "id": "PLSS-02",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "A lost corner lacks sufficient evidence to fix its original position. How must it be reestablished?",
    "explanation": "Lost corners must be reestablished via proportionate measurement tied to known controlling corners.",
    "hint": "BLM Manual Chapter 7.",
    "source": "2009 BLM Manual § 7-2, § 7-3 (Proportionate Measurement of Lost Corners)",
    "choices": [
      {
        "id": "plss02a",
        "choiceKey": "A",
        "text": "By GPS observation at the record coordinates",
        "isCorrect": false
      },
      {
        "id": "plss02b",
        "choiceKey": "B",
        "text": "By proportionate measurement from known controlling corners",
        "isCorrect": true
      },
      {
        "id": "plss02c",
        "choiceKey": "C",
        "text": "By the nearest property owner's testimony",
        "isCorrect": false
      },
      {
        "id": "plss02d",
        "choiceKey": "D",
        "text": "By placing a new monument at any convenient location",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c15"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 7-2, § 7-3 (Proportionate Measurement of Lost Corners)",
      "steps": [
        "BLM Manual Chapter 7.",
        "Lost corners must be reestablished via proportionate measurement tied to known controlling corners.",
        "Check: BLM Manual Chapter 7."
      ],
      "trap": "A common miss is choosing “By GPS observation at the record coordinates” or “By the nearest property owner's testimony” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “By GPS observation at the record coordinates” or “By the nearest property owner's testimony” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 7-2, § 7-3 (Proportionate Measurement of Lost Corners)"
  },
  {
    "id": "PLSS-03",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "Why are water boundaries called \"ambulatory\"?",
    "explanation": "Ownership follows dynamic OHWM or mean high tide, which shifts as the water body changes.",
    "hint": "A water boundary moves with the ordinary high-water line or tide line as the water body changes.",
    "source": "2009 BLM Manual § 3-159, § 8-76 (Ambulatory Water Boundaries)",
    "choices": [
      {
        "id": "plss03a",
        "choiceKey": "A",
        "text": "Because they are always fixed by meander lines",
        "isCorrect": false
      },
      {
        "id": "plss03b",
        "choiceKey": "B",
        "text": "Because ownership follows the moving ordinary high water mark",
        "isCorrect": true
      },
      {
        "id": "plss03c",
        "choiceKey": "C",
        "text": "Because they are always straight lines",
        "isCorrect": false
      },
      {
        "id": "plss03d",
        "choiceKey": "D",
        "text": "Because only federal agencies can survey them",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c24"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-159, § 8-76 (Ambulatory Water Boundaries)",
      "steps": [
        "Ask what happens to ownership when the ordinary high-water line or tide line shifts.",
        "Ownership follows dynamic OHWM or mean high tide, which shifts as the water body changes.",
        "An ambulatory water boundary follows the water as it moves; it is not frozen at the last deed call."
      ],
      "trap": "Treating a river or tide line as a fixed record monument that never moves."
    },
    "trapNote": "Treating a river or tide line as a fixed record monument that never moves.",
    "citation": "2009 BLM Manual § 3-159, § 8-76 (Ambulatory Water Boundaries)"
  },
  {
    "id": "PLSS-04",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 4,
    "type": "single",
    "prompt": "Why can a protraction diagram NOT stand in for an official survey?",
    "explanation": "Protraction diagrams are paper plans extending the rectangular scheme without field monumentation — they depict intended layout only with no on-the-ground evidence.",
    "hint": "No monuments = no official survey.",
    "source": "2009 BLM Manual § 3-138 to § 3-139 (Protraction Diagrams)",
    "choices": [
      {
        "id": "plss04a",
        "choiceKey": "A",
        "text": "They are not drawn to scale",
        "isCorrect": false
      },
      {
        "id": "plss04b",
        "choiceKey": "B",
        "text": "They lack field monumentation and represent intended layout only",
        "isCorrect": true
      },
      {
        "id": "plss04c",
        "choiceKey": "C",
        "text": "They are only used in Alaska",
        "isCorrect": false
      },
      {
        "id": "plss04d",
        "choiceKey": "D",
        "text": "They always contain errors",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-138 to § 3-139 (Protraction Diagrams)",
      "steps": [
        "No monuments = no official survey.",
        "Protraction diagrams are paper plans extending the rectangular scheme without field monumentation — they depict intended layout only with no on-the-ground evidence.",
        "Check: No monuments = no official survey."
      ],
      "trap": "A common miss is choosing “They are not drawn to scale” or “They are only used in Alaska” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “They are not drawn to scale” or “They are only used in Alaska” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-138 to § 3-139 (Protraction Diagrams)"
  },
  {
    "id": "PD-01",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "A proper Oregon legal description begins with what element before any courses and distances?",
    "explanation": "A legal description must start with a caption — a statement identifying the parcel by its relationship to a section, township, range, and county.",
    "hint": "Before the courses, an Oregon description identifies the parcel by section, township, range, and county.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption & Preamble); ORS 93.310",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption & Preamble); ORS 93.310",
    "choices": [
      {
        "id": "pd01a",
        "choiceKey": "A",
        "text": "The area in acres",
        "isCorrect": false
      },
      {
        "id": "pd01b",
        "choiceKey": "B",
        "text": "A caption identifying the section, township, range, and county",
        "isCorrect": true
      },
      {
        "id": "pd01c",
        "choiceKey": "C",
        "text": "The surveyor's license number",
        "isCorrect": false
      },
      {
        "id": "pd01d",
        "choiceKey": "D",
        "text": "The bearing to true north",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption & Preamble); ORS 93.310",
      "steps": [
        "Pro Tip: Don't forget the caption.",
        "A legal description must start with a caption — a statement identifying the parcel by its relationship to a section, township, range, and county.",
        "Check: Before the courses, an Oregon description identifies the parcel by section, township, range, and county."
      ],
      "trap": "A common miss is choosing “The area in acres” or “The surveyor's license number” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The area in acres” or “The surveyor's license number” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PD-02",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "What is the standard closing clause at the end of a metes-and-bounds legal description?",
    "explanation": "After the courses return to the POB, the description ends with \"Containing ___ acres, more or less\" (or similar area statement).",
    "hint": "After the courses close on the point of beginning, the description states the contained area.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Closing Clause); ORS 93.310",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Closing Clause); ORS 93.310",
    "choices": [
      {
        "id": "pd02a",
        "choiceKey": "A",
        "text": "\"Signed and sealed this date\"",
        "isCorrect": false
      },
      {
        "id": "pd02b",
        "choiceKey": "B",
        "text": "\"Containing ___ acres, more or less\"",
        "isCorrect": true
      },
      {
        "id": "pd02c",
        "choiceKey": "C",
        "text": "\"Subject to all existing easements\"",
        "isCorrect": false
      },
      {
        "id": "pd02d",
        "choiceKey": "D",
        "text": "\"End of description\"",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Closing Clause); ORS 93.310",
      "steps": [
        "Follow the courses back to the point of beginning, then read what a metes-and-bounds description states last.",
        "After the courses return to the POB, the description ends with \"Containing ___ acres, more or less\" (or similar area statement).",
        "After the closing call, the description states the contained area, commonly “more or less.”"
      ],
      "trap": "Stopping at the return to the POB and omitting the area clause."
    },
    "trapNote": "Stopping at the return to the POB and omitting the area clause."
  },
  {
    "id": "PD-03",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "Convert the bearing N 42°35' W to an azimuth.",
    "explanation": "NW quadrant: Azimuth = 360° − 42°35' = 317°25'.",
    "hint": "NW bearings: Az = 360° minus the bearing angle.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); Wattles, Writing Legal Descriptions",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); Wattles, Writing Legal Descriptions",
    "choices": [
      {
        "id": "pd03a",
        "choiceKey": "A",
        "text": "42°35'",
        "isCorrect": false
      },
      {
        "id": "pd03b",
        "choiceKey": "B",
        "text": "222°35'",
        "isCorrect": false
      },
      {
        "id": "pd03c",
        "choiceKey": "C",
        "text": "317°25'",
        "isCorrect": true
      },
      {
        "id": "pd03d",
        "choiceKey": "D",
        "text": "137°25'",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); Wattles, Writing Legal Descriptions",
      "steps": [
        "NW bearings: Az = 360° minus the bearing angle.",
        "NW quadrant: Azimuth = 360° − 42°35' = 317°25'.",
        "Check: NW bearings: Az = 360° minus the bearing angle."
      ],
      "trap": "A common miss is choosing “42°35'” or “222°35'” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “42°35'” or “222°35'” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PD-04",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "When a legal description has conflicting calls, courts generally prioritize which type of evidence highest?",
    "explanation": "The standard hierarchy is: (1) natural monuments, (2) artificial monuments, (3) adjoiners/boundaries of record, (4) courses and distances, (5) area.",
    "hint": "When calls conflict, monuments and other physical evidence outrank measured distances and area.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
    "choices": [
      {
        "id": "pd04a",
        "choiceKey": "A",
        "text": "Area (acreage)",
        "isCorrect": false
      },
      {
        "id": "pd04b",
        "choiceKey": "B",
        "text": "Courses and distances",
        "isCorrect": false
      },
      {
        "id": "pd04c",
        "choiceKey": "C",
        "text": "Natural monuments",
        "isCorrect": true
      },
      {
        "id": "pd04d",
        "choiceKey": "D",
        "text": "The tax assessor's map",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
      "steps": [
        "Rank the conflicting calls: monuments and other physical evidence first, then record adjoiners, then measurements.",
        "The standard hierarchy is: (1) natural monuments, (2) artificial monuments, (3) adjoiners/boundaries of record, (4) courses and distances, (5) area.",
        "When a monument and a distance disagree, the monument controls. Area is the weakest call."
      ],
      "trap": "Letting a deed distance or acreage override a found monument."
    },
    "trapNote": "Letting a deed distance or acreage override a found monument."
  },
  {
    "id": "PD-05",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "A 19th-century deed calls for \"150 rods to the large oak.\" How many feet is 150 rods?",
    "explanation": "1 rod = 16.5 ft. 150 × 16.5 = 2,475 ft. (Also: 150 rods ÷ 4 = 37.5 chains.)",
    "hint": "1 rod = 16.5 feet.",
    "source": "2009 BLM Manual § 2-42 (Linear Units — Rods, Chains & Feet); Wattles, Writing Legal Descriptions",
    "citation": "2009 BLM Manual § 2-42 (Linear Units — Rods, Chains & Feet); Wattles, Writing Legal Descriptions",
    "choices": [
      {
        "id": "pd05a",
        "choiceKey": "A",
        "text": "1,500 ft",
        "isCorrect": false
      },
      {
        "id": "pd05b",
        "choiceKey": "B",
        "text": "2,475 ft",
        "isCorrect": true
      },
      {
        "id": "pd05c",
        "choiceKey": "C",
        "text": "2,250 ft",
        "isCorrect": false
      },
      {
        "id": "pd05d",
        "choiceKey": "D",
        "text": "990 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 2-42 (Linear Units — Rods, Chains & Feet); Wattles, Writing Legal Descriptions",
      "steps": [
        "1 rod = 16.5 feet.",
        "1 rod = 16.5 ft. 150 × 16.5 = 2,475 ft. (Also: 150 rods ÷ 4 = 37.5 chains.)",
        "Check: 1 rod = 16.5 feet."
      ],
      "trap": "A common miss is choosing “1,500 ft” or “2,250 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1,500 ft” or “2,250 ft” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PD-06",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "Oregon and Washington differ on curve labeling in legal descriptions. Which curve element does Oregon typically require that is not always required elsewhere?",
    "explanation": "Oregon requires delta (central angle), radius, arc length, chord bearing, and chord distance. The full set ensures the curve is fully defined on the plat.",
    "hint": "Oregon plat curve data includes the central angle, radius, arc length, and chord bearing and length.",
    "source": "ORS 92.050(8)",
    "citation": "ORS 92.050(8)",
    "choices": [
      {
        "id": "pd06a",
        "choiceKey": "A",
        "text": "Only the radius and arc length",
        "isCorrect": false
      },
      {
        "id": "pd06b",
        "choiceKey": "B",
        "text": "Delta, radius, arc length, chord bearing, and chord distance",
        "isCorrect": true
      },
      {
        "id": "pd06c",
        "choiceKey": "C",
        "text": "Only the tangent length",
        "isCorrect": false
      },
      {
        "id": "pd06d",
        "choiceKey": "D",
        "text": "Curve data is never required in Oregon",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.050(8)",
      "steps": [
        "Open ORS 92.050(8) and list every curve element Oregon requires on the plat.",
        "Oregon requires delta (central angle), radius, arc length, chord bearing, and chord distance. The full set ensures the curve is fully defined on the plat.",
        "Oregon wants the curve fully defined: delta, radius, arc length, and chord bearing and distance."
      ],
      "trap": "Giving only radius and delta, which can be enough in some other states but not on an Oregon plat."
    },
    "trapNote": "Giving only radius and delta, which can be enough in some other states but not on an Oregon plat.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "UT-01",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 105.620, what standard of belief must an adverse possession claimant satisfy for the entire 10-year period?",
    "explanation": "ORS 105.620 requires an \"honest belief\" of ownership with an objective basis throughout the 10-year statutory period.",
    "hint": "Oregon added this requirement in 2009.",
    "source": "ORS 105.620(1)(b)",
    "citation": "ORS 105.620(1)(b)",
    "choices": [
      {
        "id": "ut01a",
        "choiceKey": "A",
        "text": "Mere occupation without any belief",
        "isCorrect": false
      },
      {
        "id": "ut01b",
        "choiceKey": "B",
        "text": "Honest belief of ownership with an objective basis",
        "isCorrect": true
      },
      {
        "id": "ut01c",
        "choiceKey": "C",
        "text": "Knowledge that the land belongs to someone else",
        "isCorrect": false
      },
      {
        "id": "ut01d",
        "choiceKey": "D",
        "text": "Good faith purchase from a title company",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1)(b)",
      "steps": [
        "Oregon added this requirement in 2009.",
        "ORS 105.620 requires an \"honest belief\" of ownership with an objective basis throughout the 10-year statutory period.",
        "Check: Oregon added this requirement in 2009."
      ],
      "trap": "A common miss is choosing “Mere occupation without any belief” or “Knowledge that the land belongs to someone else” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Mere occupation without any belief” or “Knowledge that the land belongs to someone else” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "UT-02",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the statutory period for adverse possession in Oregon?",
    "explanation": "ORS 105.620 requires continuous possession for 10 years under the required conditions.",
    "hint": "A round number, less than 20.",
    "source": "ORS 105.620(1)(a)",
    "citation": "ORS 105.620(1)(a)",
    "choices": [
      {
        "id": "ut02a",
        "choiceKey": "A",
        "text": "5 years",
        "isCorrect": false
      },
      {
        "id": "ut02b",
        "choiceKey": "B",
        "text": "7 years",
        "isCorrect": false
      },
      {
        "id": "ut02c",
        "choiceKey": "C",
        "text": "10 years",
        "isCorrect": true
      },
      {
        "id": "ut02d",
        "choiceKey": "D",
        "text": "20 years",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1)(a)",
      "steps": [
        "A round number, less than 20.",
        "ORS 105.620 requires continuous possession for 10 years under the required conditions.",
        "Check: A round number, less than 20."
      ],
      "trap": "A common miss is choosing “5 years” or “7 years” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “5 years” or “7 years” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "UT-03",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 105.620(2)(a), what is the difference between \"color of title\" and \"claim of right\"?",
    "explanation": "ORS 105.620(2)(a) treats possession as hostile if it is under claim of right or with color of title. Color of title means the adverse possessor claims under a written conveyance of the property, or by operation of law from one claiming under a written conveyance. The statute does not define claim of right and does not require the writing to be defective.",
    "hint": "One path uses a written conveyance; the other does not.",
    "source": "ORS 105.620(2)(a)",
    "citation": "ORS 105.620(2)(a)",
    "choices": [
      {
        "id": "ut03a",
        "choiceKey": "A",
        "text": "They are identical legal concepts",
        "isCorrect": false
      },
      {
        "id": "ut03b",
        "choiceKey": "B",
        "text": "Color of title is a claim under a written conveyance; claim of right is hostile possession without that writing",
        "isCorrect": true
      },
      {
        "id": "ut03c",
        "choiceKey": "C",
        "text": "Color of title applies only to government land",
        "isCorrect": false
      },
      {
        "id": "ut03d",
        "choiceKey": "D",
        "text": "Claim of right requires a survey; color of title does not",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(2)(a)",
      "steps": [
        "One path uses a written conveyance; the other does not.",
        "ORS 105.620(2)(a) treats possession as hostile if it is under claim of right or with color of title. Color of title means the adverse possessor claims under a written conveyance of the property, or by operation of law from one claiming under a written conveyance. The statute does not define claim of right and does not require the writing to be defective.",
        "Check: One path uses a written conveyance; the other does not."
      ],
      "trap": "A common miss is choosing “They are identical legal concepts” or “Color of title applies only to government land” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “They are identical legal concepts” or “Color of title applies only to government land” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "UT-04",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "When accretion gradually adds land to a riparian parcel, who typically owns the new land?",
    "explanation": "Gradual accretion belongs to the upland (riparian) owner. The boundary follows the moving ordinary high water mark.",
    "hint": "Gradual vs. sudden — different rules apply.",
    "source": "ORS 274.025; 2009 BLM Manual § 8-76 (Accretion & Riparian Rights)",
    "citation": "ORS 274.025; 2009 BLM Manual § 8-76 (Accretion & Riparian Rights)",
    "choices": [
      {
        "id": "ut04a",
        "choiceKey": "A",
        "text": "The state retains ownership of all new land",
        "isCorrect": false
      },
      {
        "id": "ut04b",
        "choiceKey": "B",
        "text": "The upland (riparian) owner",
        "isCorrect": true
      },
      {
        "id": "ut04c",
        "choiceKey": "C",
        "text": "The county surveyor",
        "isCorrect": false
      },
      {
        "id": "ut04d",
        "choiceKey": "D",
        "text": "Whoever files a claim first",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 274.025; 2009 BLM Manual § 8-76 (Accretion & Riparian Rights)",
      "steps": [
        "Gradual vs. sudden — different rules apply.",
        "Gradual accretion belongs to the upland (riparian) owner. The boundary follows the moving ordinary high water mark.",
        "Check: Gradual vs. sudden — different rules apply."
      ],
      "trap": "A common miss is choosing “The state retains ownership of all new land” or “The county surveyor” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The state retains ownership of all new land” or “The county surveyor” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "UT-05",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "How does avulsion differ from accretion in its effect on property boundaries?",
    "explanation": "Avulsion is a sudden change (flood, earthquake). Unlike accretion, boundaries do NOT follow the sudden change — the boundary remains at the pre-event location.",
    "hint": "Sudden vs. gradual — which one moves the boundary?",
    "source": "2009 BLM Manual § 8-81, § 8-90 (Avulsion Doctrine); Brown’s Boundary Control (6th ed., Ch. 8)",
    "citation": "2009 BLM Manual § 8-81, § 8-90 (Avulsion Doctrine); Brown’s Boundary Control (6th ed., Ch. 8)",
    "choices": [
      {
        "id": "ut05a",
        "choiceKey": "A",
        "text": "Boundaries immediately follow the new water line",
        "isCorrect": false
      },
      {
        "id": "ut05b",
        "choiceKey": "B",
        "text": "Boundaries remain at the pre-event location after a sudden change",
        "isCorrect": true
      },
      {
        "id": "ut05c",
        "choiceKey": "C",
        "text": "Avulsion and accretion have identical boundary effects",
        "isCorrect": false
      },
      {
        "id": "ut05d",
        "choiceKey": "D",
        "text": "Avulsion only applies to ocean coastlines",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 8-81, § 8-90 (Avulsion Doctrine); Brown’s Boundary Control (6th ed., Ch. 8)",
      "steps": [
        "Sudden vs. gradual — which one moves the boundary?",
        "Avulsion is a sudden change (flood, earthquake). Unlike accretion, boundaries do NOT follow the sudden change — the boundary remains at the pre-event location.",
        "Check: Sudden vs. gradual — which one moves the boundary?."
      ],
      "trap": "A common miss is choosing “Boundaries immediately follow the new water line” or “Avulsion and accretion have identical boundary effects” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Boundaries immediately follow the new water line” or “Avulsion and accretion have identical boundary effects” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "UT-06",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 2,
    "type": "single",
    "prompt": "On the Oregon PLS exam, if a case law question appears, where will you typically find the court's decision?",
    "explanation": "Case law questions present a 1–2 page court decision. The holding (answer) is almost always in the LAST paragraph.",
    "hint": "Read the last paragraph first.",
    "source": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus — Item 4 (Oregon Boundary Case Law)",
    "citation": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus — Item 4 (Oregon Boundary Case Law)",
    "choices": [
      {
        "id": "ut06a",
        "choiceKey": "A",
        "text": "The first sentence of the document",
        "isCorrect": false
      },
      {
        "id": "ut06b",
        "choiceKey": "B",
        "text": "The last paragraph of the court decision",
        "isCorrect": true
      },
      {
        "id": "ut06c",
        "choiceKey": "C",
        "text": "A footnote at the bottom",
        "isCorrect": false
      },
      {
        "id": "ut06d",
        "choiceKey": "D",
        "text": "It will be highlighted in bold",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4d"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OSBEELS Oregon-Specific Land Surveying Examination Syllabus — Item 4 (Oregon Boundary Case Law)",
      "steps": [
        "Read the last paragraph first.",
        "Case law questions present a 1–2 page court decision. The holding (answer) is almost always in the LAST paragraph.",
        "Check: Read the last paragraph first."
      ],
      "trap": "A common miss is choosing “The first sentence of the document” or “A footnote at the bottom” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The first sentence of the document” or “A footnote at the bottom” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "DG-01",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 2,
    "type": "single",
    "prompt": "What is the primary advantage of Oregon's low-distortion OCRS projections over legacy State Plane?",
    "explanation": "OCRS zones are scaled to regional terrain heights so grid distances closely match ground distances, minimizing the grid-to-ground correction.",
    "hint": "OCRS zones are scaled to local terrain so grid distances stay close to ground distances.",
    "source": "ODOT OCRS Handbook & User Guide; ORS 93.312",
    "citation": "ODOT OCRS Handbook & User Guide; ORS 93.312",
    "choices": [
      {
        "id": "dg01a",
        "choiceKey": "A",
        "text": "OCRS uses a different ellipsoid than NAD 83",
        "isCorrect": false
      },
      {
        "id": "dg01b",
        "choiceKey": "B",
        "text": "Grid distances closely match ground distances at regional elevations",
        "isCorrect": true
      },
      {
        "id": "dg01c",
        "choiceKey": "C",
        "text": "OCRS eliminates the need for GPS",
        "isCorrect": false
      },
      {
        "id": "dg01d",
        "choiceKey": "D",
        "text": "OCRS only works at sea level",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ODOT OCRS Handbook & User Guide; ORS 93.312",
      "steps": [
        "Ask why a low-distortion zone makes a grid distance look like a ground distance.",
        "OCRS zones are scaled to regional terrain heights so grid distances closely match ground distances, minimizing the grid-to-ground correction.",
        "OCRS zones are scaled to regional terrain height so the grid-to-ground correction stays small."
      ],
      "trap": "Answering with a datum or sea-level slogan instead of the terrain-scale reason OCRS exists."
    },
    "trapNote": "Answering with a datum or sea-level slogan instead of the terrain-scale reason OCRS exists.",
    "lookupAuthorityId": "ocrs"
  },
  {
    "id": "DG-02",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "Senate Bill 877 (2011) authorized what change regarding coordinate systems in Oregon?",
    "explanation": "SB 877 allows OCRS to be used wherever State Plane coordinates were previously required by law, giving OCRS legal equivalence.",
    "hint": "A legislative authorization, not a technical change.",
    "source": "ORS 93.312 (SB 877, 2011 — Oregon Coordinate System); ODOT OCRS Handbook & User Guide",
    "citation": "ORS 93.312 (SB 877, 2011 — Oregon Coordinate System); ODOT OCRS Handbook & User Guide",
    "choices": [
      {
        "id": "dg02a",
        "choiceKey": "A",
        "text": "Abolished the use of all coordinate systems",
        "isCorrect": false
      },
      {
        "id": "dg02b",
        "choiceKey": "B",
        "text": "Authorized OCRS wherever State Plane was previously required",
        "isCorrect": true
      },
      {
        "id": "dg02c",
        "choiceKey": "C",
        "text": "Required all surveys to use WGS 84",
        "isCorrect": false
      },
      {
        "id": "dg02d",
        "choiceKey": "D",
        "text": "Eliminated the need for survey monuments",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 93.312 (SB 877, 2011 — Oregon Coordinate System); ODOT OCRS Handbook & User Guide",
      "steps": [
        "A legislative authorization, not a technical change.",
        "SB 877 allows OCRS to be used wherever State Plane coordinates were previously required by law, giving OCRS legal equivalence.",
        "Check: A legislative authorization, not a technical change."
      ],
      "trap": "A common miss is choosing “Abolished the use of all coordinate systems” or “Required all surveys to use WGS 84” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Abolished the use of all coordinate systems” or “Required all surveys to use WGS 84” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-93"
  },
  {
    "id": "DG-03",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 2,
    "type": "single",
    "prompt": "NAD 83 is a _______ datum; NAVD 88 is a _______ datum.",
    "explanation": "NAD 83 defines horizontal positions (latitude/longitude). NAVD 88 defines vertical positions (elevations/orthometric heights).",
    "hint": "One is for plan position, the other for height.",
    "source": "NGS NAD 83(2011) & NAVD 88 Datum Documentation (NOAA Manual NOS NGS 5)",
    "citation": "NGS NAD 83(2011) & NAVD 88 Datum Documentation (NOAA Manual NOS NGS 5)",
    "choices": [
      {
        "id": "dg03a",
        "choiceKey": "A",
        "text": "vertical; horizontal",
        "isCorrect": false
      },
      {
        "id": "dg03b",
        "choiceKey": "B",
        "text": "horizontal; vertical",
        "isCorrect": true
      },
      {
        "id": "dg03c",
        "choiceKey": "C",
        "text": "tidal; geodetic",
        "isCorrect": false
      },
      {
        "id": "dg03d",
        "choiceKey": "D",
        "text": "local; global",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS NAD 83(2011) & NAVD 88 Datum Documentation (NOAA Manual NOS NGS 5)",
      "steps": [
        "One is for plan position, the other for height.",
        "NAD 83 defines horizontal positions (latitude/longitude). NAVD 88 defines vertical positions (elevations/orthometric heights).",
        "Check: One is for plan position, the other for height."
      ],
      "trap": "A common miss is choosing “vertical; horizontal” or “tidal; geodetic” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “vertical; horizontal” or “tidal; geodetic” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "DG-04",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the role of a geoid model (e.g., GEOID18) in GPS surveying?",
    "explanation": "GPS gives ellipsoidal heights. A geoid model converts ellipsoidal heights to orthometric (mean sea level) heights by providing the geoid-ellipsoid separation (N value).",
    "hint": "GPS measures height above the ellipsoid, not sea level.",
    "source": "NGS GEOID18 Technical Documentation (H = h − N)",
    "citation": "NGS GEOID18 Technical Documentation (H = h − N)",
    "choices": [
      {
        "id": "dg04a",
        "choiceKey": "A",
        "text": "It converts horizontal coordinates between datums",
        "isCorrect": false
      },
      {
        "id": "dg04b",
        "choiceKey": "B",
        "text": "It converts ellipsoidal heights to orthometric heights",
        "isCorrect": true
      },
      {
        "id": "dg04c",
        "choiceKey": "C",
        "text": "It eliminates multipath error",
        "isCorrect": false
      },
      {
        "id": "dg04d",
        "choiceKey": "D",
        "text": "It determines the magnetic declination",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS GEOID18 Technical Documentation (H = h − N)",
      "steps": [
        "GPS measures height above the ellipsoid, not sea level.",
        "GPS gives ellipsoidal heights. A geoid model converts ellipsoidal heights to orthometric (mean sea level) heights by providing the geoid-ellipsoid separation (N value).",
        "Check: GPS measures height above the ellipsoid, not sea level."
      ],
      "trap": "A common miss is choosing “It converts horizontal coordinates between datums” or “It eliminates multipath error” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “It converts horizontal coordinates between datums” or “It eliminates multipath error” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "DG-05",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "The Oregon Real-time GPS Network (ORGN) provides what service to surveyors?",
    "explanation": "ORGN is a network of permanent GNSS base stations across Oregon that provides real-time corrections for RTK surveying, eliminating the need for a surveyor's own base station.",
    "hint": "ORGN is a statewide network of permanent GNSS base stations that broadcasts real-time corrections.",
    "source": "ODOT Oregon Real-Time GNSS Network (ORGN) User Guide; ODOT OCRS Handbook & User Guide",
    "citation": "ODOT Oregon Real-Time GNSS Network (ORGN) User Guide; ODOT OCRS Handbook & User Guide",
    "choices": [
      {
        "id": "dg05a",
        "choiceKey": "A",
        "text": "Post-processed static positions only",
        "isCorrect": false
      },
      {
        "id": "dg05b",
        "choiceKey": "B",
        "text": "Real-time GNSS corrections from permanent base stations",
        "isCorrect": true
      },
      {
        "id": "dg05c",
        "choiceKey": "C",
        "text": "Automatic legal description generation",
        "isCorrect": false
      },
      {
        "id": "dg05d",
        "choiceKey": "D",
        "text": "Boundary adjudication services",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ODOT Oregon Real-Time GNSS Network (ORGN) User Guide; ODOT OCRS Handbook & User Guide",
      "steps": [
        "Ask what a statewide GNSS network supplies that a lone rover does not.",
        "ORGN is a network of permanent GNSS base stations across Oregon that provides real-time corrections for RTK surveying, eliminating the need for a surveyor's own base station.",
        "ORGN broadcasts real-time corrections from permanent bases, so the crew does not need its own base station."
      ],
      "trap": "Describing ORGN as a mapping website or a boundary-adjudication service."
    },
    "trapNote": "Describing ORGN as a mapping website or a boundary-adjudication service."
  },
  {
    "id": "DG-06",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "When field-checking OCRS residual scale factors, what two measurement methods would you compare?",
    "explanation": "Compare a GNSS baseline distance (grid) against a total station ground measurement. The difference reveals the grid-to-ground scale factor for that location.",
    "hint": "One gives grid distance; the other gives ground distance.",
    "source": "ODOT OCRS Handbook & User Guide (Grid-to-Ground Field Verification)",
    "citation": "ODOT OCRS Handbook & User Guide (Grid-to-Ground Field Verification)",
    "choices": [
      {
        "id": "dg06a",
        "choiceKey": "A",
        "text": "Two different GPS receivers at the same point",
        "isCorrect": false
      },
      {
        "id": "dg06b",
        "choiceKey": "B",
        "text": "GNSS baseline (grid) vs. total station (ground)",
        "isCorrect": true
      },
      {
        "id": "dg06c",
        "choiceKey": "C",
        "text": "Compass bearing vs. magnetic declination",
        "isCorrect": false
      },
      {
        "id": "dg06d",
        "choiceKey": "D",
        "text": "Two different geoid models",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a",
      "cor5c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ODOT OCRS Handbook & User Guide (Grid-to-Ground Field Verification)",
      "steps": [
        "One gives grid distance; the other gives ground distance.",
        "Compare a GNSS baseline distance (grid) against a total station ground measurement. The difference reveals the grid-to-ground scale factor for that location.",
        "Check: One gives grid distance; the other gives ground distance."
      ],
      "trap": "A common miss is choosing “Two different GPS receivers at the same point” or “Compass bearing vs. magnetic declination” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Two different GPS receivers at the same point” or “Compass bearing vs. magnetic declination” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ocrs"
  },
  {
    "id": "MATH-201",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Convert 47°15'30\" to decimal degrees.",
    "explanation": "47 + 15/60 + 30/3600 = 47 + 0.25 + 0.00833 = 47.2583°.",
    "hint": "Minutes ÷ 60, seconds ÷ 3600.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Angular Units); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ma201a",
        "choiceKey": "A",
        "text": "47.2583°",
        "isCorrect": true
      },
      {
        "id": "ma201b",
        "choiceKey": "B",
        "text": "47.1530°",
        "isCorrect": false
      },
      {
        "id": "ma201c",
        "choiceKey": "C",
        "text": "47.3083°",
        "isCorrect": false
      },
      {
        "id": "ma201d",
        "choiceKey": "D",
        "text": "47.2250°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Angular Units); NCEES FS Reference Handbook",
      "steps": [
        "Minutes ÷ 60, seconds ÷ 3600.",
        "47 + 15/60 + 30/3600 = 47 + 0.25 + 0.00833 = 47.2583°.",
        "Check: Minutes ÷ 60, seconds ÷ 3600."
      ],
      "trap": "A common miss is choosing “47.1530°” or “47.3083°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “47.1530°” or “47.3083°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Angular Units); NCEES FS Reference Handbook"
  },
  {
    "id": "MATH-202",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "A triangle has sides a=150, b=200, c=250. What is the area using Heron's formula?",
    "explanation": "s=(150+200+250)/2=300. A=√(300×150×100×50)=√(225,000,000)=15,000 sq units.",
    "hint": "First find s = half-perimeter.",
    "source": "NCEES FS Reference Handbook — Plane Geometry (Heron’s Formula)",
    "choices": [
      {
        "id": "ma202a",
        "choiceKey": "A",
        "text": "12,500 sq units",
        "isCorrect": false
      },
      {
        "id": "ma202b",
        "choiceKey": "B",
        "text": "15,000 sq units",
        "isCorrect": true
      },
      {
        "id": "ma202c",
        "choiceKey": "C",
        "text": "18,750 sq units",
        "isCorrect": false
      },
      {
        "id": "ma202d",
        "choiceKey": "D",
        "text": "20,000 sq units",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c9",
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Plane Geometry (Heron’s Formula)",
      "steps": [
        "First find s = half-perimeter.",
        "s=(150+200+250)/2=300. A=√(300×150×100×50)=√(225,000,000)=15,000 sq units.",
        "Check: First find s = half-perimeter."
      ],
      "trap": "A common miss is choosing “12,500 sq units” or “18,750 sq units” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “12,500 sq units” or “18,750 sq units” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Plane Geometry (Heron’s Formula)"
  },
  {
    "id": "MATH-203",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "What is the bearing of a line with azimuth 225°?",
    "explanation": "225° is in the SW quadrant (180-270). Bearing = 225-180 = S 45° W.",
    "hint": "SW quadrant: subtract 180.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ma203a",
        "choiceKey": "A",
        "text": "N 45° W",
        "isCorrect": false
      },
      {
        "id": "ma203b",
        "choiceKey": "B",
        "text": "S 45° W",
        "isCorrect": true
      },
      {
        "id": "ma203c",
        "choiceKey": "C",
        "text": "S 45° E",
        "isCorrect": false
      },
      {
        "id": "ma203d",
        "choiceKey": "D",
        "text": "N 45° E",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2",
      "c19"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "SW quadrant: subtract 180.",
        "225° is in the SW quadrant (180-270). Bearing = 225-180 = S 45° W.",
        "Check: SW quadrant: subtract 180."
      ],
      "trap": "A common miss is choosing “N 45° W” or “S 45° E” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “N 45° W” or “S 45° E” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "MATH-204",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "Using the Law of Cosines, find side c if a=100, b=80, angle C=60°.",
    "explanation": "c²=100²+80²−2(100)(80)cos60°=10000+6400−16000(0.5)=16400−8000=8400. c=√8400≈91.65.",
    "hint": "cos(60°) = 0.5.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
    "choices": [
      {
        "id": "ma204a",
        "choiceKey": "A",
        "text": "91.65",
        "isCorrect": true
      },
      {
        "id": "ma204b",
        "choiceKey": "B",
        "text": "86.60",
        "isCorrect": false
      },
      {
        "id": "ma204c",
        "choiceKey": "C",
        "text": "100.00",
        "isCorrect": false
      },
      {
        "id": "ma204d",
        "choiceKey": "D",
        "text": "78.10",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c8"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)",
      "steps": [
        "cos(60°) = 0.5.",
        "c²=100²+80²−2(100)(80)cos60°=10000+6400−16000(0.5)=16400−8000=8400. c=√8400≈91.65.",
        "Check: cos(60°) = 0.5."
      ],
      "trap": "A common miss is choosing “86.60” or “100.00” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “86.60” or “100.00” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Cosines)"
  },
  {
    "id": "MATH-205",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "Using the Law of Sines, what is angle B if a=120, A=40°, b=150?",
    "explanation": "sinB/150 = sin40°/120. sinB = 150×sin40°/120 = 150×0.6428/120 = 0.8035. B = arcsin(0.8035) ≈ 53.5°.",
    "hint": "Set up sinB/b = sinA/a.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)",
    "choices": [
      {
        "id": "ma205a",
        "choiceKey": "A",
        "text": "53.5°",
        "isCorrect": true
      },
      {
        "id": "ma205b",
        "choiceKey": "B",
        "text": "50.0°",
        "isCorrect": false
      },
      {
        "id": "ma205c",
        "choiceKey": "C",
        "text": "60.2°",
        "isCorrect": false
      },
      {
        "id": "ma205d",
        "choiceKey": "D",
        "text": "45.8°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c1"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)",
      "steps": [
        "Set up sinB/b = sinA/a.",
        "sinB/150 = sin40°/120. sinB = 150×sin40°/120 = 150×0.6428/120 = 0.8035. B = arcsin(0.8035) ≈ 53.5°.",
        "Check: Set up sinB/b = sinA/a."
      ],
      "trap": "A common miss is choosing “50.0°” or “60.2°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “50.0°” or “60.2°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Law of Sines)"
  },
  {
    "id": "MATH-206",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "What is the azimuth of a bearing N 72° E?",
    "explanation": "NE quadrant: azimuth equals the bearing angle. Azimuth = 72°.",
    "hint": "NE quadrant is the simplest conversion.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ma206a",
        "choiceKey": "A",
        "text": "72°",
        "isCorrect": true
      },
      {
        "id": "ma206b",
        "choiceKey": "B",
        "text": "108°",
        "isCorrect": false
      },
      {
        "id": "ma206c",
        "choiceKey": "C",
        "text": "288°",
        "isCorrect": false
      },
      {
        "id": "ma206d",
        "choiceKey": "D",
        "text": "342°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c2",
      "c19"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook",
      "steps": [
        "NE quadrant is the simplest conversion.",
        "NE quadrant: azimuth equals the bearing angle. Azimuth = 72°.",
        "Check: NE quadrant is the simplest conversion."
      ],
      "trap": "A common miss is choosing “108°” or “288°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “108°” or “288°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 7 — Azimuths & Bearings); NCEES FS Reference Handbook"
  },
  {
    "id": "T-201",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "A traverse course has a bearing S 30° E and distance 400 ft. What is the latitude (N/S component)?",
    "explanation": "Latitude = dist × cos(bearing) = 400 × cos30° = 400 × 0.866 = 346.4 ft South (negative).",
    "hint": "Latitude = distance × cosine of bearing angle.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t201a",
        "choiceKey": "A",
        "text": "-346.4 ft",
        "isCorrect": true
      },
      {
        "id": "t201b",
        "choiceKey": "B",
        "text": "+346.4 ft",
        "isCorrect": false
      },
      {
        "id": "t201c",
        "choiceKey": "C",
        "text": "-200.0 ft",
        "isCorrect": false
      },
      {
        "id": "t201d",
        "choiceKey": "D",
        "text": "+200.0 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Latitude = distance × cosine of bearing angle.",
        "Latitude = dist × cos(bearing) = 400 × cos30° = 400 × 0.866 = 346.4 ft South (negative).",
        "Check: Latitude = distance × cosine of bearing angle."
      ],
      "trap": "A common miss is choosing “+346.4 ft” or “-200.0 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “+346.4 ft” or “-200.0 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "T-202",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "The closure error of a traverse is 0.15 ft over a total perimeter of 1,500 ft. What is the relative precision?",
    "explanation": "Relative precision = closure/perimeter = 0.15/1500 = 1/10,000.",
    "hint": "Divide closure by total distance, express as a ratio.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t202a",
        "choiceKey": "A",
        "text": "1:10,000",
        "isCorrect": true
      },
      {
        "id": "t202b",
        "choiceKey": "B",
        "text": "1:15,000",
        "isCorrect": false
      },
      {
        "id": "t202c",
        "choiceKey": "C",
        "text": "1:5,000",
        "isCorrect": false
      },
      {
        "id": "t202d",
        "choiceKey": "D",
        "text": "1:1,500",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c18",
      "c20"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook",
      "steps": [
        "Divide closure by total distance, express as a ratio.",
        "Relative precision = closure/perimeter = 0.15/1500 = 1/10,000.",
        "Check: Divide closure by total distance, express as a ratio."
      ],
      "trap": "A common miss is choosing “1:15,000” or “1:5,000” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1:15,000” or “1:5,000” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Relative Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "T-203",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 4,
    "type": "single",
    "prompt": "In the Compass Rule adjustment, how is the latitude correction for a course calculated?",
    "explanation": "Compass Rule: correction = −(closure × course length / total perimeter). Proportional to course length.",
    "hint": "The correction is proportional to the length of each course.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t203a",
        "choiceKey": "A",
        "text": "Closure × (course length / total perimeter)",
        "isCorrect": true
      },
      {
        "id": "t203b",
        "choiceKey": "B",
        "text": "Closure × (course latitude / total latitude)",
        "isCorrect": false
      },
      {
        "id": "t203c",
        "choiceKey": "C",
        "text": "Closure / number of courses",
        "isCorrect": false
      },
      {
        "id": "t203d",
        "choiceKey": "D",
        "text": "Closure × (course departure / total departure)",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c3"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook",
      "steps": [
        "The correction is proportional to the length of each course.",
        "Compass Rule: correction = −(closure × course length / total perimeter). Proportional to course length.",
        "Check: The correction is proportional to the length of each course."
      ],
      "trap": "A common miss is choosing “Closure × (course latitude / total latitude)” or “Closure / number of courses” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Closure × (course latitude / total latitude)” or “Closure / number of courses” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Compass Rule Adjustment); NCEES FS Reference Handbook"
  },
  {
    "id": "T-204",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 2,
    "type": "single",
    "prompt": "The departure (E/W component) of a course with bearing N 45° E and distance 200 ft is:",
    "explanation": "Departure = dist × sin(bearing) = 200 × sin45° = 200 × 0.7071 = 141.4 ft East.",
    "hint": "Departure = distance × sine of bearing angle.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t204a",
        "choiceKey": "A",
        "text": "+141.4 ft",
        "isCorrect": true
      },
      {
        "id": "t204b",
        "choiceKey": "B",
        "text": "-141.4 ft",
        "isCorrect": false
      },
      {
        "id": "t204c",
        "choiceKey": "C",
        "text": "+100.0 ft",
        "isCorrect": false
      },
      {
        "id": "t204d",
        "choiceKey": "D",
        "text": "+173.2 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook",
      "steps": [
        "Departure = distance × sine of bearing angle.",
        "Departure = dist × sin(bearing) = 200 × sin45° = 200 × 0.7071 = 141.4 ft East.",
        "Check: Departure = distance × sine of bearing angle."
      ],
      "trap": "A common miss is choosing “-141.4 ft” or “+100.0 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “-141.4 ft” or “+100.0 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Latitudes & Departures); NCEES FS Reference Handbook"
  },
  {
    "id": "ERR-201",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "If the standard deviation of a single measurement is ±0.02 ft, what is the standard deviation of the mean of 16 measurements?",
    "explanation": "σ_mean = σ/√n = 0.02/√16 = 0.02/4 = ±0.005 ft.",
    "hint": "Divide by the square root of the number of measurements.",
    "source": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
    "choices": [
      {
        "id": "er201a",
        "choiceKey": "A",
        "text": "±0.005 ft",
        "isCorrect": true
      },
      {
        "id": "er201b",
        "choiceKey": "B",
        "text": "±0.010 ft",
        "isCorrect": false
      },
      {
        "id": "er201c",
        "choiceKey": "C",
        "text": "±0.001 ft",
        "isCorrect": false
      },
      {
        "id": "er201d",
        "choiceKey": "D",
        "text": "±0.020 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c6"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
      "steps": [
        "Divide by the square root of the number of measurements.",
        "σ_mean = σ/√n = 0.02/√16 = 0.02/4 = ±0.005 ft.",
        "Check: Divide by the square root of the number of measurements."
      ],
      "trap": "A common miss is choosing “±0.010 ft” or “±0.001 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “±0.010 ft” or “±0.001 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)"
  },
  {
    "id": "ERR-202",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "The combined correction for curvature and refraction (in feet) at a distance of 1 mile is approximately:",
    "explanation": "C&R ≈ 0.574M² where M is distance in miles. 0.574×1² = 0.574 ft ≈ 0.57 ft.",
    "hint": "The formula is 0.574M² where M is in miles.",
    "source": "NCEES FS Reference Handbook — Leveling (Curvature & Refraction); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4)",
    "choices": [
      {
        "id": "er202a",
        "choiceKey": "A",
        "text": "0.57 ft",
        "isCorrect": true
      },
      {
        "id": "er202b",
        "choiceKey": "B",
        "text": "0.07 ft",
        "isCorrect": false
      },
      {
        "id": "er202c",
        "choiceKey": "C",
        "text": "1.14 ft",
        "isCorrect": false
      },
      {
        "id": "er202d",
        "choiceKey": "D",
        "text": "2.30 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c13"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Leveling (Curvature & Refraction); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4)",
      "steps": [
        "The formula is 0.574M² where M is in miles.",
        "C&R ≈ 0.574M² where M is distance in miles. 0.574×1² = 0.574 ft ≈ 0.57 ft.",
        "Check: The formula is 0.574M² where M is in miles."
      ],
      "trap": "A common miss is choosing “0.07 ft” or “1.14 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “0.07 ft” or “1.14 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Leveling (Curvature & Refraction); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4)"
  },
  {
    "id": "ERR-203",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which type of error is eliminated by taking equal numbers of foresight and backsight readings?",
    "explanation": "Collimation error (line-of-sight not parallel to the telescope axis) cancels when BS and FS distances are equal.",
    "hint": "Equal foresight and backsight distances cancel collimation error in differential leveling.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Balanced Leveling Sights); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "er203a",
        "choiceKey": "A",
        "text": "Collimation error",
        "isCorrect": true
      },
      {
        "id": "er203b",
        "choiceKey": "B",
        "text": "Personal reading error",
        "isCorrect": false
      },
      {
        "id": "er203c",
        "choiceKey": "C",
        "text": "Settlement error",
        "isCorrect": false
      },
      {
        "id": "er203d",
        "choiceKey": "D",
        "text": "Temperature error",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Balanced Leveling Sights); NCEES FS Reference Handbook",
      "steps": [
        "In differential leveling, ask which instrument error cancels when backsights and foresights are the same length.",
        "Collimation error (line-of-sight not parallel to the telescope axis) cancels when BS and FS distances are equal.",
        "Equal sight distances cancel collimation error. They do not cancel a bad rod reading or settlement."
      ],
      "trap": "Naming a personal or temperature error instead of the collimation error that equal sights remove."
    },
    "trapNote": "Naming a personal or temperature error instead of the collimation error that equal sights remove.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Balanced Leveling Sights); NCEES FS Reference Handbook"
  },
  {
    "id": "ERR-204",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "A systematic error is one that:",
    "explanation": "Systematic errors follow a pattern and can be corrected by applying formulas, calibration, or field procedures. They accumulate in one direction.",
    "hint": "A systematic error repeats in the same direction and can be modeled or calibrated out.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "er204a",
        "choiceKey": "A",
        "text": "Follows a pattern and can be corrected by a mathematical model",
        "isCorrect": true
      },
      {
        "id": "er204b",
        "choiceKey": "B",
        "text": "Is equally likely to be positive or negative",
        "isCorrect": false
      },
      {
        "id": "er204c",
        "choiceKey": "C",
        "text": "Cannot be reduced by repeated observations",
        "isCorrect": false
      },
      {
        "id": "er204d",
        "choiceKey": "D",
        "text": "Cancels out over many measurements",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook",
      "steps": [
        "Ask whether the error follows a pattern that a calibration or formula can remove.",
        "Systematic errors follow a pattern and can be corrected by applying formulas, calibration, or field procedures. They accumulate in one direction.",
        "A systematic error repeats in one direction. A random error is equally likely to be high or low."
      ],
      "trap": "Describing a systematic error as scatter that cancels over many measurements."
    },
    "trapNote": "Describing a systematic error as scatter that cancels over many measurements.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3 — Theory of Errors); NCEES FS Reference Handbook"
  },
  {
    "id": "ERR-205",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "Two distances are measured: 500.00 ± 0.03 ft and 300.00 ± 0.02 ft. The error of the sum is:",
    "explanation": "Propagation of random errors in addition: σ_sum = √(0.03² + 0.02²) = √(0.0009+0.0004) = √0.0013 = ±0.036 ft.",
    "hint": "Square root of sum of squares for independent errors.",
    "source": "NCEES FS Reference Handbook — Error Propagation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
    "choices": [
      {
        "id": "er205a",
        "choiceKey": "A",
        "text": "±0.036 ft",
        "isCorrect": true
      },
      {
        "id": "er205b",
        "choiceKey": "B",
        "text": "±0.050 ft",
        "isCorrect": false
      },
      {
        "id": "er205c",
        "choiceKey": "C",
        "text": "±0.025 ft",
        "isCorrect": false
      },
      {
        "id": "er205d",
        "choiceKey": "D",
        "text": "±0.005 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c12"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Error Propagation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
      "steps": [
        "Square root of sum of squares for independent errors.",
        "Propagation of random errors in addition: σ_sum = √(0.03² + 0.02²) = √(0.0009+0.0004) = √0.0013 = ±0.036 ft.",
        "Check: Square root of sum of squares for independent errors."
      ],
      "trap": "A common miss is choosing “±0.050 ft” or “±0.025 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “±0.050 ft” or “±0.025 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Error Propagation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)"
  },
  {
    "id": "BL-201",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "In a conflict between a monument and a measured distance, which controls?",
    "explanation": "The hierarchy of calls places natural monuments first, then artificial monuments, then adjoiners, then courses and distances, then area. Monuments control over distances.",
    "hint": "A found monument controls over a conflicting measured distance.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
    "choices": [
      {
        "id": "bl201a",
        "choiceKey": "A",
        "text": "The monument",
        "isCorrect": true
      },
      {
        "id": "bl201b",
        "choiceKey": "B",
        "text": "The measured distance",
        "isCorrect": false
      },
      {
        "id": "bl201c",
        "choiceKey": "C",
        "text": "Whichever was recorded first",
        "isCorrect": false
      },
      {
        "id": "bl201d",
        "choiceKey": "D",
        "text": "The surveyor decides",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
      "steps": [
        "When a monument and a measured distance disagree, apply the hierarchy of calls.",
        "The hierarchy of calls places natural monuments first, then artificial monuments, then adjoiners, then courses and distances, then area. Monuments control over distances.",
        "The found monument controls over the distance written in the deed."
      ],
      "trap": "Holding the deed distance because it was measured or recorded more recently."
    },
    "trapNote": "Holding the deed distance because it was measured or recorded more recently.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310"
  },
  {
    "id": "BL-202",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "What does \"senior rights\" mean in boundary law?",
    "explanation": "The first (older) conveyance is the \"senior\" deed. Senior rights take priority over junior (later) conveyances when there is a conflict or overlap.",
    "hint": "First in time is first in right.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)",
    "choices": [
      {
        "id": "bl202a",
        "choiceKey": "A",
        "text": "The earlier conveyance takes priority over later ones",
        "isCorrect": true
      },
      {
        "id": "bl202b",
        "choiceKey": "B",
        "text": "The larger parcel always takes priority",
        "isCorrect": false
      },
      {
        "id": "bl202c",
        "choiceKey": "C",
        "text": "The conveyance with the most monuments takes priority",
        "isCorrect": false
      },
      {
        "id": "bl202d",
        "choiceKey": "D",
        "text": "The most recent survey controls",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)",
      "steps": [
        "First in time is first in right.",
        "The first (older) conveyance is the \"senior\" deed. Senior rights take priority over junior (later) conveyances when there is a conflict or overlap.",
        "Check: First in time is first in right."
      ],
      "trap": "A common miss is choosing “The larger parcel always takes priority” or “The conveyance with the most monuments takes priority” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The larger parcel always takes priority” or “The conveyance with the most monuments takes priority” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 10 — Sequential Conveyances)"
  },
  {
    "id": "BL-203",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "multi",
    "prompt": "Which are elements of the OCEAN acronym for adverse possession? Select all.",
    "explanation": "OCEAN: Open, Continuous, Exclusive, Adverse/hostile, Notorious. All five must be met for the statutory period.",
    "hint": "Five letters, five requirements.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson (6th ed., Ch. 11)",
    "choices": [
      {
        "id": "bl203a",
        "choiceKey": "A",
        "text": "Open and Notorious",
        "isCorrect": true
      },
      {
        "id": "bl203b",
        "choiceKey": "B",
        "text": "Continuous",
        "isCorrect": true
      },
      {
        "id": "bl203c",
        "choiceKey": "C",
        "text": "Consensual",
        "isCorrect": false
      },
      {
        "id": "bl203d",
        "choiceKey": "D",
        "text": "Exclusive",
        "isCorrect": true
      }
    ],
    "conceptIds": [
      "c4"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson (6th ed., Ch. 11)",
      "steps": [
        "Five letters, five requirements.",
        "OCEAN: Open, Continuous, Exclusive, Adverse/hostile, Notorious. All five must be met for the statutory period.",
        "Check: Five letters, five requirements."
      ],
      "trap": "The usual miss is checking a nearby idea that is not required, or leaving out one required element."
    },
    "trapNote": "The usual miss is checking a nearby idea that is not required, or leaving out one required element.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Adverse Possession); Robillard & Wilson (6th ed., Ch. 11)"
  },
  {
    "id": "BL-204",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "In the hierarchy of calls, which has the LOWEST priority?",
    "explanation": "Hierarchy: natural monuments > artificial monuments > adjoiners > course & distance > area. Area (quantity) has the lowest priority.",
    "hint": "What is usually the most unreliable element of a description?",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
    "choices": [
      {
        "id": "bl204a",
        "choiceKey": "A",
        "text": "Area (quantity of land)",
        "isCorrect": true
      },
      {
        "id": "bl204b",
        "choiceKey": "B",
        "text": "Natural monuments",
        "isCorrect": false
      },
      {
        "id": "bl204c",
        "choiceKey": "C",
        "text": "Bearings and distances",
        "isCorrect": false
      },
      {
        "id": "bl204d",
        "choiceKey": "D",
        "text": "Adjoiners (calls for adjoining owners)",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
      "steps": [
        "What is usually the most unreliable element of a description?",
        "Hierarchy: natural monuments > artificial monuments > adjoiners > course & distance > area. Area (quantity) has the lowest priority.",
        "Check: What is usually the most unreliable element of a description?."
      ],
      "trap": "A common miss is choosing “Natural monuments” or “Bearings and distances” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Natural monuments” or “Bearings and distances” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310"
  },
  {
    "id": "PLSS-201",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "In the PLSS, sections are numbered starting in which corner of a township?",
    "explanation": "Section 1 is in the NE corner, numbering goes west to 6, drops south, snakes east to 12, etc.",
    "hint": "Start northeast, snake westward.",
    "source": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)",
    "choices": [
      {
        "id": "pl201a",
        "choiceKey": "A",
        "text": "Northeast",
        "isCorrect": true
      },
      {
        "id": "pl201b",
        "choiceKey": "B",
        "text": "Northwest",
        "isCorrect": false
      },
      {
        "id": "pl201c",
        "choiceKey": "C",
        "text": "Southeast",
        "isCorrect": false
      },
      {
        "id": "pl201d",
        "choiceKey": "D",
        "text": "Southwest",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c7"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)",
      "steps": [
        "Start northeast, snake westward.",
        "Section 1 is in the NE corner, numbering goes west to 6, drops south, snakes east to 12, etc.",
        "Check: Start northeast, snake westward."
      ],
      "trap": "A common miss is choosing “Northwest” or “Southeast” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Northwest” or “Southeast” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-3 (Numbering of Sections in a Township)"
  },
  {
    "id": "PLSS-202",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "A meander line establishes:",
    "explanation": "Meander lines are NOT boundaries. They are survey lines run to approximate the sinuosities of a bank or shoreline. The actual boundary is the water body itself (OHWM).",
    "hint": "The boundary follows water, not the surveyed line.",
    "source": "2009 BLM Manual § 3-159, § 3-160 (Meander Lines)",
    "choices": [
      {
        "id": "pl202a",
        "choiceKey": "A",
        "text": "The approximate location of a water boundary for area computation",
        "isCorrect": true
      },
      {
        "id": "pl202b",
        "choiceKey": "B",
        "text": "A fixed legal boundary along a waterway",
        "isCorrect": false
      },
      {
        "id": "pl202c",
        "choiceKey": "C",
        "text": "The high-water mark permanently",
        "isCorrect": false
      },
      {
        "id": "pl202d",
        "choiceKey": "D",
        "text": "A riparian rights boundary",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c5"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-159, § 3-160 (Meander Lines)",
      "steps": [
        "The boundary follows water, not the surveyed line.",
        "Meander lines are NOT boundaries. They are survey lines run to approximate the sinuosities of a bank or shoreline. The actual boundary is the water body itself (OHWM).",
        "Check: The boundary follows water, not the surveyed line."
      ],
      "trap": "A common miss is choosing “A fixed legal boundary along a waterway” or “The high-water mark permanently” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A fixed legal boundary along a waterway” or “The high-water mark permanently” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-159, § 3-160 (Meander Lines)"
  },
  {
    "id": "PLSS-203",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 4,
    "type": "single",
    "prompt": "Single proportionate measure is used to restore a corner on a line between two existing corners. Double proportion is used when:",
    "explanation": "Double proportion is used at the intersection of two lines (e.g., section corners at interior positions) where control exists in four directions.",
    "hint": "Double proportion restores a corner controlled by intersecting lines in both cardinal directions.",
    "source": "2009 BLM Manual § 7-8 to § 7-16 (Single & Double Proportionate Measurement)",
    "citation": "2009 BLM Manual § 7-8 to § 7-16 (Single & Double Proportionate Measurement)",
    "choices": [
      {
        "id": "pl203a",
        "choiceKey": "A",
        "text": "The corner is at the intersection of two lines with control in four directions",
        "isCorrect": true
      },
      {
        "id": "pl203b",
        "choiceKey": "B",
        "text": "Two corners on the same line are missing",
        "isCorrect": false
      },
      {
        "id": "pl203c",
        "choiceKey": "C",
        "text": "The corner is a meander corner",
        "isCorrect": false
      },
      {
        "id": "pl203d",
        "choiceKey": "D",
        "text": "Only one original corner remains in the township",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c15"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 7-8 to § 7-16 (Single & Double Proportionate Measurement)",
      "steps": [
        "Ask whether the missing corner sits on one line or at the crossing of two lines.",
        "Double proportion is used at the intersection of two lines (e.g., section corners at interior positions) where control exists in four directions.",
        "Double proportion needs control in four directions at the intersection. Single proportion stays on one line."
      ],
      "trap": "Using double proportion for two missing corners on the same line, or for a meander corner."
    },
    "trapNote": "Using double proportion for two missing corners on the same line, or for a meander corner.",
    "lookupAuthorityId": "blm-double"
  },
  {
    "id": "PLSS-204",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "How many acres are in a standard section?",
    "explanation": "A standard section is 1 mile × 1 mile = 640 acres.",
    "hint": "One square mile.",
    "source": "2009 BLM Manual § 3-32 (Standard Section Acreage)",
    "choices": [
      {
        "id": "pl204a",
        "choiceKey": "A",
        "text": "640",
        "isCorrect": true
      },
      {
        "id": "pl204b",
        "choiceKey": "B",
        "text": "320",
        "isCorrect": false
      },
      {
        "id": "pl204c",
        "choiceKey": "C",
        "text": "160",
        "isCorrect": false
      },
      {
        "id": "pl204d",
        "choiceKey": "D",
        "text": "1,280",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c24"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-32 (Standard Section Acreage)",
      "steps": [
        "One square mile.",
        "A standard section is 1 mile × 1 mile = 640 acres.",
        "Check: One square mile."
      ],
      "trap": "A common miss is choosing “320” or “160” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “320” or “160” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-32 (Standard Section Acreage)"
  },
  {
    "id": "PLSS-205",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "The NE¼ of the SW¼ of Section 12 contains how many acres?",
    "explanation": "¼ of a section = 160 acres. ¼ of ¼ = 40 acres.",
    "hint": "Each quarter division cuts the acreage by 4.",
    "source": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
    "choices": [
      {
        "id": "pl205a",
        "choiceKey": "A",
        "text": "40 acres",
        "isCorrect": true
      },
      {
        "id": "pl205b",
        "choiceKey": "B",
        "text": "80 acres",
        "isCorrect": false
      },
      {
        "id": "pl205c",
        "choiceKey": "C",
        "text": "160 acres",
        "isCorrect": false
      },
      {
        "id": "pl205d",
        "choiceKey": "D",
        "text": "20 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c24"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
      "steps": [
        "Each quarter division cuts the acreage by 4.",
        "¼ of a section = 160 acres. ¼ of ¼ = 40 acres.",
        "Check: Each quarter division cuts the acreage by 4."
      ],
      "trap": "A common miss is choosing “80 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “80 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)"
  },
  {
    "id": "GEO-201",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-geo",
    "difficulty": 3,
    "type": "single",
    "prompt": "NAD83 is a:",
    "explanation": "NAD83 (North American Datum of 1983) is a horizontal geodetic datum based on the GRS-80 ellipsoid. It defines latitude and longitude for North America.",
    "hint": "It defines horizontal positions, not elevations.",
    "source": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Ellipsoid); NCEES FS Reference Handbook — Geodesy",
    "choices": [
      {
        "id": "ge201a",
        "choiceKey": "A",
        "text": "Horizontal geodetic datum",
        "isCorrect": true
      },
      {
        "id": "ge201b",
        "choiceKey": "B",
        "text": "Vertical geodetic datum",
        "isCorrect": false
      },
      {
        "id": "ge201c",
        "choiceKey": "C",
        "text": "Tidal datum",
        "isCorrect": false
      },
      {
        "id": "ge201d",
        "choiceKey": "D",
        "text": "Magnetic datum",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c29"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Ellipsoid); NCEES FS Reference Handbook — Geodesy",
      "steps": [
        "It defines horizontal positions, not elevations.",
        "NAD83 (North American Datum of 1983) is a horizontal geodetic datum based on the GRS-80 ellipsoid. It defines latitude and longitude for North America.",
        "Check: It defines horizontal positions, not elevations."
      ],
      "trap": "A common miss is choosing “Vertical geodetic datum” or “Tidal datum” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Vertical geodetic datum” or “Tidal datum” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Ellipsoid); NCEES FS Reference Handbook — Geodesy"
  },
  {
    "id": "GEO-202",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-geo",
    "difficulty": 3,
    "type": "single",
    "prompt": "NAVD88 elevations are referenced to:",
    "explanation": "NAVD88 (North American Vertical Datum of 1988) is based on a single tidal benchmark at Father Point/Rimouski, Quebec, Canada.",
    "hint": "Single tidal benchmark in Canada.",
    "source": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)",
    "choices": [
      {
        "id": "ge202a",
        "choiceKey": "A",
        "text": "A single tidal benchmark at Father Point, Quebec",
        "isCorrect": true
      },
      {
        "id": "ge202b",
        "choiceKey": "B",
        "text": "Mean sea level averaged across 26 tide gauges",
        "isCorrect": false
      },
      {
        "id": "ge202c",
        "choiceKey": "C",
        "text": "The GRS-80 ellipsoid",
        "isCorrect": false
      },
      {
        "id": "ge202d",
        "choiceKey": "D",
        "text": "The WGS84 geoid",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c29"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)",
      "steps": [
        "Single tidal benchmark in Canada.",
        "NAVD88 (North American Vertical Datum of 1988) is based on a single tidal benchmark at Father Point/Rimouski, Quebec, Canada.",
        "Check: Single tidal benchmark in Canada."
      ],
      "trap": "A common miss is choosing “Mean sea level averaged across 26 tide gauges” or “The GRS-80 ellipsoid” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Mean sea level averaged across 26 tide gauges” or “The GRS-80 ellipsoid” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)"
  },
  {
    "id": "GEO-203",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-geo",
    "difficulty": 4,
    "type": "single",
    "prompt": "State Plane Coordinate Systems use which two map projections?",
    "explanation": "SPCS uses Transverse Mercator (for states elongated N-S) and Lambert Conformal Conic (for states elongated E-W).",
    "hint": "One for north-south states, one for east-west states.",
    "source": "NOAA Manual NOS NGS 5 (State Plane Coordinate System of 1983)",
    "choices": [
      {
        "id": "ge203a",
        "choiceKey": "A",
        "text": "Transverse Mercator and Lambert Conformal Conic",
        "isCorrect": true
      },
      {
        "id": "ge203b",
        "choiceKey": "B",
        "text": "Mercator and Polar Stereographic",
        "isCorrect": false
      },
      {
        "id": "ge203c",
        "choiceKey": "C",
        "text": "UTM and Albers Equal Area",
        "isCorrect": false
      },
      {
        "id": "ge203d",
        "choiceKey": "D",
        "text": "Oblique Mercator and Sinusoidal",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c30",
      "c31"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NOAA Manual NOS NGS 5 (State Plane Coordinate System of 1983)",
      "steps": [
        "One for north-south states, one for east-west states.",
        "SPCS uses Transverse Mercator (for states elongated N-S) and Lambert Conformal Conic (for states elongated E-W).",
        "Check: One for north-south states, one for east-west states."
      ],
      "trap": "A common miss is choosing “Mercator and Polar Stereographic” or “UTM and Albers Equal Area” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Mercator and Polar Stereographic” or “UTM and Albers Equal Area” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NOAA Manual NOS NGS 5 (State Plane Coordinate System of 1983)"
  },
  {
    "id": "FS-201",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 2,
    "type": "single",
    "prompt": "A total station measures:",
    "explanation": "A total station combines an electronic theodolite (angles) with an EDM (distances) to measure both horizontal/vertical angles and slope distances.",
    "hint": "It combines two instruments into one.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Total Station Instruments)",
    "choices": [
      {
        "id": "fs201a",
        "choiceKey": "A",
        "text": "Both angles and distances electronically",
        "isCorrect": true
      },
      {
        "id": "fs201b",
        "choiceKey": "B",
        "text": "Only horizontal angles",
        "isCorrect": false
      },
      {
        "id": "fs201c",
        "choiceKey": "C",
        "text": "Only distances",
        "isCorrect": false
      },
      {
        "id": "fs201d",
        "choiceKey": "D",
        "text": "Only elevations",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c27"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Total Station Instruments)",
      "steps": [
        "It combines two instruments into one.",
        "A total station combines an electronic theodolite (angles) with an EDM (distances) to measure both horizontal/vertical angles and slope distances.",
        "Check: It combines two instruments into one."
      ],
      "trap": "A common miss is choosing “Only horizontal angles” or “Only distances” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only horizontal angles” or “Only distances” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Total Station Instruments)"
  },
  {
    "id": "FS-202",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "PDOP in GPS surveying stands for:",
    "explanation": "PDOP = Position Dilution of Precision. It describes the geometric strength of satellite configuration. Lower PDOP = better geometry = better positions.",
    "hint": "It measures satellite geometry quality.",
    "source": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "fs202a",
        "choiceKey": "A",
        "text": "Position Dilution of Precision",
        "isCorrect": true
      },
      {
        "id": "fs202b",
        "choiceKey": "B",
        "text": "Positional Data Output Protocol",
        "isCorrect": false
      },
      {
        "id": "fs202c",
        "choiceKey": "C",
        "text": "Point Distribution of Parameters",
        "isCorrect": false
      },
      {
        "id": "fs202d",
        "choiceKey": "D",
        "text": "Precision Determination of Position",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c26"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook",
      "steps": [
        "It measures satellite geometry quality.",
        "PDOP = Position Dilution of Precision. It describes the geometric strength of satellite configuration. Lower PDOP = better geometry = better positions.",
        "Check: It measures satellite geometry quality."
      ],
      "trap": "A common miss is choosing “Positional Data Output Protocol” or “Point Distribution of Parameters” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Positional Data Output Protocol” or “Point Distribution of Parameters” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "FS-203",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "In differential leveling, the elevation of a turning point is calculated as:",
    "explanation": "HI = known elev + BS. TP elev = HI − FS. So TP = (known elev + BS) − FS.",
    "hint": "Add backsight to get HI, subtract foresight for new elevation.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4 — Differential Leveling); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "fs203a",
        "choiceKey": "A",
        "text": "HI minus foresight reading",
        "isCorrect": true
      },
      {
        "id": "fs203b",
        "choiceKey": "B",
        "text": "HI plus foresight reading",
        "isCorrect": false
      },
      {
        "id": "fs203c",
        "choiceKey": "C",
        "text": "Backsight minus foresight",
        "isCorrect": false
      },
      {
        "id": "fs203d",
        "choiceKey": "D",
        "text": "Foresight minus backsight",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c28"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4 — Differential Leveling); NCEES FS Reference Handbook",
      "steps": [
        "Add backsight to get HI, subtract foresight for new elevation.",
        "HI = known elev + BS. TP elev = HI − FS. So TP = (known elev + BS) − FS.",
        "Check: Add backsight to get HI, subtract foresight for new elevation."
      ],
      "trap": "A common miss is choosing “HI plus foresight reading” or “Backsight minus foresight” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “HI plus foresight reading” or “Backsight minus foresight” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4 — Differential Leveling); NCEES FS Reference Handbook"
  },
  {
    "id": "FS-204",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 4,
    "type": "single",
    "prompt": "The minimum number of satellites needed for a 3D GPS position fix is:",
    "explanation": "Four satellites are needed: three to determine X, Y, Z coordinates and a fourth to solve for the receiver clock error.",
    "hint": "Three for position, one more for the clock.",
    "source": "Sickle, GPS for Land Surveyors (4th ed., Ch. 2 — Pseudorange Positioning); Ghilani & Wolf (15th ed., Ch. 13)",
    "choices": [
      {
        "id": "fs204a",
        "choiceKey": "A",
        "text": "4",
        "isCorrect": true
      },
      {
        "id": "fs204b",
        "choiceKey": "B",
        "text": "3",
        "isCorrect": false
      },
      {
        "id": "fs204c",
        "choiceKey": "C",
        "text": "5",
        "isCorrect": false
      },
      {
        "id": "fs204d",
        "choiceKey": "D",
        "text": "6",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c26"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Sickle, GPS for Land Surveyors (4th ed., Ch. 2 — Pseudorange Positioning); Ghilani & Wolf (15th ed., Ch. 13)",
      "steps": [
        "Three for position, one more for the clock.",
        "Four satellites are needed: three to determine X, Y, Z coordinates and a fourth to solve for the receiver clock error.",
        "Check: Three for position, one more for the clock."
      ],
      "trap": "A common miss is choosing “3” or “5” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “3” or “5” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Sickle, GPS for Land Surveyors (4th ed., Ch. 2 — Pseudorange Positioning); Ghilani & Wolf (15th ed., Ch. 13)"
  },
  {
    "id": "FS-205",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 2,
    "type": "single",
    "prompt": "The \"face left\" and \"face right\" procedure with a total station eliminates:",
    "explanation": "Observing on both faces averages out systematic instrument errors including collimation, trunnion axis tilt, and vertical index error.",
    "hint": "Two faces cancel instrument misalignment.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Direct & Reverse Total Station Observations)",
    "choices": [
      {
        "id": "fs205a",
        "choiceKey": "A",
        "text": "Systematic instrument errors (collimation, trunnion axis)",
        "isCorrect": true
      },
      {
        "id": "fs205b",
        "choiceKey": "B",
        "text": "Atmospheric refraction",
        "isCorrect": false
      },
      {
        "id": "fs205c",
        "choiceKey": "C",
        "text": "Centering errors",
        "isCorrect": false
      },
      {
        "id": "fs205d",
        "choiceKey": "D",
        "text": "Target height mistakes",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c27",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Direct & Reverse Total Station Observations)",
      "steps": [
        "Two faces cancel instrument misalignment.",
        "Observing on both faces averages out systematic instrument errors including collimation, trunnion axis tilt, and vertical index error.",
        "Check: Two faces cancel instrument misalignment."
      ],
      "trap": "A common miss is choosing “Atmospheric refraction” or “Centering errors” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Atmospheric refraction” or “Centering errors” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Direct & Reverse Total Station Observations)"
  },
  {
    "id": "PS-201",
    "examIds": [
      "ps"
    ],
    "topicId": "ps-prac",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the minimum positional tolerance for an ALTA/NSPS Land Title Survey?",
    "explanation": "The 2021 ALTA/NSPS Standards require a relative positional precision of 2 cm (0.07 ft) at the 95% confidence level.",
    "hint": "ALTA/NSPS relative positional precision is stated in centimeters at the 95% confidence level.",
    "source": "ALTA/NSPS 2021 Standards",
    "citation": "ALTA/NSPS 2021 Standards",
    "choices": [
      {
        "id": "ps201a",
        "choiceKey": "A",
        "text": "2 cm (0.07 ft) at 95% confidence",
        "isCorrect": true
      },
      {
        "id": "ps201b",
        "choiceKey": "B",
        "text": "1 cm (0.03 ft) at 95% confidence",
        "isCorrect": false
      },
      {
        "id": "ps201c",
        "choiceKey": "C",
        "text": "5 cm (0.16 ft) at 90% confidence",
        "isCorrect": false
      },
      {
        "id": "ps201d",
        "choiceKey": "D",
        "text": "0.1 ft at 68% confidence",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c32"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "ALTA/NSPS 2021 Standards",
      "steps": [
        "Read the ALTA/NSPS relative positional precision in the units and confidence level the standard actually uses.",
        "The 2021 ALTA/NSPS Standards require a relative positional precision of 2 cm (0.07 ft) at the 95% confidence level.",
        "The 2021 standard is 2 cm (0.07 ft) at 95% confidence, not a tenth of a foot at 68%."
      ],
      "trap": "Quoting a one-tenth-foot or 68% figure that the current ALTA/NSPS standard does not use."
    },
    "trapNote": "Quoting a one-tenth-foot or 68% figure that the current ALTA/NSPS standard does not use."
  },
  {
    "id": "PS-202",
    "examIds": [
      "ps"
    ],
    "topicId": "ps-prac",
    "difficulty": 2,
    "type": "single",
    "prompt": "Table A items in an ALTA survey are:",
    "explanation": "Table A contains optional items that the client can request, such as flood zone determination, setback lines, or utility locations. They are NOT automatic.",
    "hint": "The client checks the ones they want.",
    "source": "ALTA/NSPS 2021 Standards",
    "citation": "ALTA/NSPS 2021 Standards",
    "choices": [
      {
        "id": "ps202a",
        "choiceKey": "A",
        "text": "Optional items selected by the client",
        "isCorrect": true
      },
      {
        "id": "ps202b",
        "choiceKey": "B",
        "text": "Mandatory requirements for all ALTA surveys",
        "isCorrect": false
      },
      {
        "id": "ps202c",
        "choiceKey": "C",
        "text": "Items the surveyor must decline",
        "isCorrect": false
      },
      {
        "id": "ps202d",
        "choiceKey": "D",
        "text": "Title company requirements only",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c32"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "ALTA/NSPS 2021 Standards",
      "steps": [
        "The client checks the ones they want.",
        "Table A contains optional items that the client can request, such as flood zone determination, setback lines, or utility locations. They are NOT automatic.",
        "Check: The client checks the ones they want."
      ],
      "trap": "A common miss is choosing “Mandatory requirements for all ALTA surveys” or “Items the surveyor must decline” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Mandatory requirements for all ALTA surveys” or “Items the surveyor must decline” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PS-203",
    "examIds": [
      "ps"
    ],
    "topicId": "ps-prac",
    "difficulty": 3,
    "type": "single",
    "prompt": "When staking a building on a construction site, \"cut\" means:",
    "explanation": "Cut means the existing ground is above the planned grade — material must be removed. Fill means ground is below grade — material must be added.",
    "hint": "Removing material to reach grade.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Construction & Grade Staking)",
    "choices": [
      {
        "id": "ps203a",
        "choiceKey": "A",
        "text": "Existing ground is above grade; material must be removed",
        "isCorrect": true
      },
      {
        "id": "ps203b",
        "choiceKey": "B",
        "text": "Existing ground is below grade; material must be added",
        "isCorrect": false
      },
      {
        "id": "ps203c",
        "choiceKey": "C",
        "text": "The distance from the stake to the building corner",
        "isCorrect": false
      },
      {
        "id": "ps203d",
        "choiceKey": "D",
        "text": "An error in the computed elevation",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c33"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Construction & Grade Staking)",
      "steps": [
        "Removing material to reach grade.",
        "Cut means the existing ground is above the planned grade — material must be removed. Fill means ground is below grade — material must be added.",
        "Check: Removing material to reach grade."
      ],
      "trap": "A common miss is choosing “Existing ground is below grade; material must be added” or “The distance from the stake to the building corner” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Existing ground is below grade; material must be added” or “The distance from the stake to the building corner” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Construction & Grade Staking)"
  },
  {
    "id": "OR-201",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "The Oregon Donation Land Claim Act of 1850 granted how many acres to a married couple?",
    "explanation": "A married couple could claim 640 acres (one square mile) — 320 to the husband and 320 in the wife's name. Single men could claim 320 acres.",
    "hint": "Double the single man's allotment.",
    "source": "Donation Land Claim Act of 1850",
    "citation": "Donation Land Claim Act of 1850",
    "choices": [
      {
        "id": "or201a",
        "choiceKey": "A",
        "text": "640 acres",
        "isCorrect": true
      },
      {
        "id": "or201b",
        "choiceKey": "B",
        "text": "320 acres",
        "isCorrect": false
      },
      {
        "id": "or201c",
        "choiceKey": "C",
        "text": "160 acres",
        "isCorrect": false
      },
      {
        "id": "or201d",
        "choiceKey": "D",
        "text": "1,280 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Donation Land Claim Act of 1850",
      "steps": [
        "Double the single man's allotment.",
        "A married couple could claim 640 acres (one square mile) — 320 to the husband and 320 in the wife's name. Single men could claim 320 acres.",
        "Check: Double the single man's allotment."
      ],
      "trap": "A common miss is choosing “320 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “320 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-202",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "DLC boundaries in Oregon often conflict with PLSS lines because:",
    "explanation": "DLCs were claimed and settled BEFORE the PLSS survey was extended into Oregon. Settlers established their claims using natural features and custom descriptions, which rarely aligned with the later rectangular survey.",
    "hint": "Which came first — the claims or the grid?",
    "source": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual § 7-54",
    "citation": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual § 7-54",
    "choices": [
      {
        "id": "or202a",
        "choiceKey": "A",
        "text": "DLCs were established before the PLSS survey reached Oregon",
        "isCorrect": true
      },
      {
        "id": "or202b",
        "choiceKey": "B",
        "text": "The PLSS was intentionally designed to avoid DLCs",
        "isCorrect": false
      },
      {
        "id": "or202c",
        "choiceKey": "C",
        "text": "DLCs used metric measurements",
        "isCorrect": false
      },
      {
        "id": "or202d",
        "choiceKey": "D",
        "text": "Congress required DLCs to follow section lines",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1b",
      "cor1c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual § 7-54",
      "steps": [
        "Which came first — the claims or the grid?",
        "DLCs were claimed and settled BEFORE the PLSS survey was extended into Oregon. Settlers established their claims using natural features and custom descriptions, which rarely aligned with the later rectangular survey.",
        "Check: Which came first — the claims or the grid?."
      ],
      "trap": "A common miss is choosing “The PLSS was intentionally designed to avoid DLCs” or “DLCs used metric measurements” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The PLSS was intentionally designed to avoid DLCs” or “DLCs used metric measurements” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-203",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Under ORS 209.250, a survey must be filed with the county surveyor within how many days of setting a boundary monument?",
    "explanation": "ORS 209.250(1) requires filing within 45 days of establishing or reestablishing any boundary monument.",
    "hint": "Just over 6 weeks.",
    "source": "ORS 209.250(1)",
    "citation": "ORS 209.250(1)",
    "choices": [
      {
        "id": "or203a",
        "choiceKey": "A",
        "text": "45 days",
        "isCorrect": true
      },
      {
        "id": "or203b",
        "choiceKey": "B",
        "text": "30 days",
        "isCorrect": false
      },
      {
        "id": "or203c",
        "choiceKey": "C",
        "text": "90 days",
        "isCorrect": false
      },
      {
        "id": "or203d",
        "choiceKey": "D",
        "text": "60 days",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250(1)",
      "steps": [
        "Just over 6 weeks.",
        "ORS 209.250(1) requires filing within 45 days of establishing or reestablishing any boundary monument.",
        "Check: Just over 6 weeks."
      ],
      "trap": "A common miss is choosing “30 days” or “90 days” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “30 days” or “90 days” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR-204",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 92.060(1), the minimum initial point monument for a subdivision is:",
    "explanation": "ORS 92.060(1) specifies galvanized iron pipe at least ¾\" ID, 30\" long, OR iron rod at least ⅝\" diameter, 30\" long, with cap showing surveyor info.",
    "hint": "30 inches long, with a cap.",
    "source": "ORS 92.060(1)",
    "citation": "ORS 92.060(1)",
    "choices": [
      {
        "id": "or204a",
        "choiceKey": "A",
        "text": "Iron pipe ≥¾\" ID × 30\" or iron rod ≥⅝\" × 30\", with cap",
        "isCorrect": true
      },
      {
        "id": "or204b",
        "choiceKey": "B",
        "text": "Any iron pin at least 24\" long",
        "isCorrect": false
      },
      {
        "id": "or204c",
        "choiceKey": "C",
        "text": "Concrete monument 4\" × 4\" × 24\"",
        "isCorrect": false
      },
      {
        "id": "or204d",
        "choiceKey": "D",
        "text": "Rebar ½\" × 18\" with plastic cap",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.060(1)",
      "steps": [
        "30 inches long, with a cap.",
        "ORS 92.060(1) specifies galvanized iron pipe at least ¾\" ID, 30\" long, OR iron rod at least ⅝\" diameter, 30\" long, with cap showing surveyor info.",
        "Check: 30 inches long, with a cap."
      ],
      "trap": "A common miss is choosing “Any iron pin at least 24\" long” or “Concrete monument 4\" × 4\" × 24\"” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Any iron pin at least 24\" long” or “Concrete monument 4\" × 4\" × 24\"” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-205",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under Oregon law (ORS 105.620), adverse possession requires possession for at least:",
    "explanation": "Oregon requires 10 years continuous possession with an honest belief, held on an objectively reasonable basis, that the claimant is the owner.",
    "hint": "A decade of honest belief.",
    "source": "ORS 105.620",
    "citation": "ORS 105.620",
    "choices": [
      {
        "id": "or205a",
        "choiceKey": "A",
        "text": "10 years with honest belief",
        "isCorrect": true
      },
      {
        "id": "or205b",
        "choiceKey": "B",
        "text": "7 years with color of title",
        "isCorrect": false
      },
      {
        "id": "or205c",
        "choiceKey": "C",
        "text": "20 years with hostile intent",
        "isCorrect": false
      },
      {
        "id": "or205d",
        "choiceKey": "D",
        "text": "5 years with recorded deed",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620",
      "steps": [
        "A decade of honest belief.",
        "Oregon requires 10 years continuous possession with an honest belief, held on an objectively reasonable basis, that the claimant is the owner.",
        "Check: A decade of honest belief."
      ],
      "trap": "A common miss is choosing “7 years with color of title” or “20 years with hostile intent” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “7 years with color of title” or “20 years with hostile intent” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR-206",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 4,
    "type": "single",
    "prompt": "What distinguishes Oregon's adverse possession law from most other states?",
    "explanation": "Oregon is one of very few states requiring \"honest belief\" — the claimant must genuinely believe they own the land, with an objectively reasonable basis for that belief. Most states allow hostile/intentional adverse possession.",
    "hint": "Oregon added a subjective requirement in 1989.",
    "source": "ORS 105.620(1)(b)",
    "citation": "ORS 105.620(1)(b)",
    "choices": [
      {
        "id": "or206a",
        "choiceKey": "A",
        "text": "The \"honest belief\" requirement — claimant must genuinely believe they own the land",
        "isCorrect": true
      },
      {
        "id": "or206b",
        "choiceKey": "B",
        "text": "A shorter statutory period than other states",
        "isCorrect": false
      },
      {
        "id": "or206c",
        "choiceKey": "C",
        "text": "No requirement for continuous possession",
        "isCorrect": false
      },
      {
        "id": "or206d",
        "choiceKey": "D",
        "text": "Payment of property taxes is required",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a",
      "cor4b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1)(b)",
      "steps": [
        "Oregon added a subjective requirement in 1989.",
        "Oregon is one of very few states requiring \"honest belief\" — the claimant must genuinely believe they own the land, with an objectively reasonable basis for that belief. Most states allow hostile/intentional adverse possession.",
        "Check: Oregon added a subjective requirement in 1989."
      ],
      "trap": "A common miss is choosing “A shorter statutory period than other states” or “No requirement for continuous possession” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A shorter statutory period than other states” or “No requirement for continuous possession” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR-207",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Boundary by acquiescence in Oregon requires:",
    "explanation": "Bernheim v. Talbot holds that a boundary line acquiesced in by adjoining owners for a long time may become conclusive even without a formal agreement. Ross v. DeLorenzo distinguishes that acquiescence doctrine from boundary by agreement and notes that Oregon opinions have sometimes used “acquiescence” loosely. Unlike adverse possession, the acquiescence doctrine does not require hostile intent or an honest-belief showing.",
    "hint": "Both neighbors treat the same line as the boundary for a long time.",
    "source": "Oregon Common Law (Boundary by Acquiescence); Bernheim v. Talbot, 54 Or 30 (1909); Ross v. DeLorenzo, 65 Or App 586 (1983)",
    "citation": "Oregon Common Law (Boundary by Acquiescence); Bernheim v. Talbot, 54 Or 30 (1909); Ross v. DeLorenzo, 65 Or App 586 (1983)",
    "choices": [
      {
        "id": "or207a",
        "choiceKey": "A",
        "text": "Mutual acceptance of a boundary line for a substantial period",
        "isCorrect": true
      },
      {
        "id": "or207b",
        "choiceKey": "B",
        "text": "A written agreement between neighbors",
        "isCorrect": false
      },
      {
        "id": "or207c",
        "choiceKey": "C",
        "text": "Court-ordered boundary determination",
        "isCorrect": false
      },
      {
        "id": "or207d",
        "choiceKey": "D",
        "text": "Hostile occupation by one party",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Oregon Common Law (Boundary by Acquiescence); Bernheim v. Talbot, 54 Or 30 (1909); Ross v. DeLorenzo, 65 Or App 586 (1983)",
      "steps": [
        "Both neighbors treat the same line as the boundary for a long time.",
        "Bernheim v. Talbot holds that a boundary line acquiesced in by adjoining owners for a long time may become conclusive even without a formal agreement. Ross v. DeLorenzo distinguishes that acquiescence doctrine from boundary by agreement and notes that Oregon opinions have sometimes used “acquiescence” loosely. Unlike adverse possession, the acquiescence doctrine does not require hostile intent or an honest-belief showing.",
        "Check: Both neighbors treat the same line as the boundary for a long time."
      ],
      "trap": "A common miss is choosing “A written agreement between neighbors” or “Court-ordered boundary determination” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A written agreement between neighbors” or “Court-ordered boundary determination” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR-208",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "The proper order of elements in a metes and bounds description is:",
    "explanation": "A proper legal description includes: caption (name/location), point of beginning (POB), courses and distances around the parcel, returning to POB, then the containing clause (area).",
    "hint": "Start with where, describe the path, end with how much.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 2 & Ch. 4 — Elements of Metes & Bounds Descriptions); ORS 93.310",
    "choices": [
      {
        "id": "or208a",
        "choiceKey": "A",
        "text": "Caption → POB → Courses & Distances → Containing clause",
        "isCorrect": true
      },
      {
        "id": "or208b",
        "choiceKey": "B",
        "text": "Containing clause → POB → Courses & Distances → Caption",
        "isCorrect": false
      },
      {
        "id": "or208c",
        "choiceKey": "C",
        "text": "POB → Caption → Containing clause → Courses",
        "isCorrect": false
      },
      {
        "id": "or208d",
        "choiceKey": "D",
        "text": "Courses → POB → Caption → Area",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 2 & Ch. 4 — Elements of Metes & Bounds Descriptions); ORS 93.310",
      "steps": [
        "Start with where, describe the path, end with how much.",
        "A proper legal description includes: caption (name/location), point of beginning (POB), courses and distances around the parcel, returning to POB, then the containing clause (area).",
        "Check: Start with where, describe the path, end with how much."
      ],
      "trap": "A common miss is choosing “Containing clause → POB → Courses & Distances → Caption” or “POB → Caption → Containing clause → Courses” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Containing clause → POB → Courses & Distances → Caption” or “POB → Caption → Containing clause → Courses” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 2 & Ch. 4 — Elements of Metes & Bounds Descriptions); ORS 93.310"
  },
  {
    "id": "OR-209",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 4,
    "type": "single",
    "prompt": "When writing curve data in a legal description, which elements are typically required?",
    "explanation": "Complete curve data includes: radius, arc length, central (delta) angle, chord bearing, and chord distance. Tangent length may also be included but is redundant with the other elements.",
    "hint": "Five elements fully define a curve.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Calls); ORS 92.050(8)",
    "choices": [
      {
        "id": "or209a",
        "choiceKey": "A",
        "text": "Radius, arc length, delta angle, chord bearing, and chord distance",
        "isCorrect": true
      },
      {
        "id": "or209b",
        "choiceKey": "B",
        "text": "Radius and chord bearing only",
        "isCorrect": false
      },
      {
        "id": "or209c",
        "choiceKey": "C",
        "text": "Arc length and tangent length only",
        "isCorrect": false
      },
      {
        "id": "or209d",
        "choiceKey": "D",
        "text": "Central angle and degree of curvature only",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3b"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Calls); ORS 92.050(8)",
      "steps": [
        "Five elements fully define a curve.",
        "Complete curve data includes: radius, arc length, central (delta) angle, chord bearing, and chord distance. Tangent length may also be included but is redundant with the other elements.",
        "Check: Five elements fully define a curve."
      ],
      "trap": "A common miss is choosing “Radius and chord bearing only” or “Arc length and tangent length only” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Radius and chord bearing only” or “Arc length and tangent length only” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Calls); ORS 92.050(8)"
  },
  {
    "id": "OR-210",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "The Oregon Coordinate Reference System (OCRS) was established by which legislation?",
    "explanation": "OCRS was created by Senate Bill 877 (2009) which authorized ODOT to establish and maintain low-distortion map projections for Oregon.",
    "hint": "Senate Bill from 2009.",
    "source": "ORS 93.312 (SB 877 — Oregon Coordinate Reference System); ODOT OCRS Handbook & User Guide",
    "citation": "ORS 93.312 (SB 877 — Oregon Coordinate Reference System); ODOT OCRS Handbook & User Guide",
    "choices": [
      {
        "id": "or210a",
        "choiceKey": "A",
        "text": "Senate Bill 877 (2009)",
        "isCorrect": true
      },
      {
        "id": "or210b",
        "choiceKey": "B",
        "text": "ORS 209.150",
        "isCorrect": false
      },
      {
        "id": "or210c",
        "choiceKey": "C",
        "text": "Executive Order 99-01",
        "isCorrect": false
      },
      {
        "id": "or210d",
        "choiceKey": "D",
        "text": "House Bill 2152 (2015)",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 93.312 (SB 877 — Oregon Coordinate Reference System); ODOT OCRS Handbook & User Guide",
      "steps": [
        "Senate Bill from 2009.",
        "OCRS was created by Senate Bill 877 (2009) which authorized ODOT to establish and maintain low-distortion map projections for Oregon.",
        "Check: Senate Bill from 2009."
      ],
      "trap": "A common miss is choosing “ORS 209.150” or “Executive Order 99-01” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 209.150” or “Executive Order 99-01” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-93"
  },
  {
    "id": "OR-211",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 4,
    "type": "single",
    "prompt": "What is the primary advantage of OCRS zones over standard State Plane zones?",
    "explanation": "OCRS zones are designed with much smaller areas so the scale factor stays very close to 1.0 (low distortion). Standard State Plane zones cover larger areas and can have scale factors of 1:10,000 or worse, requiring grid-to-ground corrections.",
    "hint": "Scale factor close to 1.0 — no conversion needed.",
    "source": "ODOT OCRS Handbook & User Guide (Ch. 1–2 — Low-Distortion Projections)",
    "citation": "ODOT OCRS Handbook & User Guide (Ch. 1–2 — Low-Distortion Projections)",
    "choices": [
      {
        "id": "or211a",
        "choiceKey": "A",
        "text": "Much lower grid-to-ground distortion (scale factor near 1.0)",
        "isCorrect": true
      },
      {
        "id": "or211b",
        "choiceKey": "B",
        "text": "They use a different ellipsoid",
        "isCorrect": false
      },
      {
        "id": "or211c",
        "choiceKey": "C",
        "text": "They eliminate the need for GPS",
        "isCorrect": false
      },
      {
        "id": "or211d",
        "choiceKey": "D",
        "text": "They cover all of Oregon in a single zone",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a",
      "c30"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ODOT OCRS Handbook & User Guide (Ch. 1–2 — Low-Distortion Projections)",
      "steps": [
        "Scale factor close to 1.0 — no conversion needed.",
        "OCRS zones are designed with much smaller areas so the scale factor stays very close to 1.0 (low distortion). Standard State Plane zones cover larger areas and can have scale factors of 1:10,000 or worse, requiring grid-to-ground corrections.",
        "Check: Scale factor close to 1.0 — no conversion needed."
      ],
      "trap": "A common miss is choosing “They use a different ellipsoid” or “They eliminate the need for GPS” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “They use a different ellipsoid” or “They eliminate the need for GPS” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ocrs"
  },
  {
    "id": "OR-212",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 672.005, the practice of land surveying includes:",
    "explanation": "ORS 672 defines land surveying as determining positions of points on the earth's surface, establishing property boundaries, platting, and preparing maps and descriptions for boundary determination.",
    "hint": "It's about positions, boundaries, and legal descriptions.",
    "source": "ORS 672.005",
    "citation": "ORS 672.005",
    "choices": [
      {
        "id": "or212a",
        "choiceKey": "A",
        "text": "Establishing property boundaries and preparing maps/descriptions",
        "isCorrect": true
      },
      {
        "id": "or212b",
        "choiceKey": "B",
        "text": "Only construction layout and staking",
        "isCorrect": false
      },
      {
        "id": "or212c",
        "choiceKey": "C",
        "text": "Only topographic mapping",
        "isCorrect": false
      },
      {
        "id": "or212d",
        "choiceKey": "D",
        "text": "Real estate appraisal and title search",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672.005",
      "steps": [
        "It's about positions, boundaries, and legal descriptions.",
        "ORS 672 defines land surveying as determining positions of points on the earth's surface, establishing property boundaries, platting, and preparing maps and descriptions for boundary determination.",
        "Check: It's about positions, boundaries, and legal descriptions."
      ],
      "trap": "A common miss is choosing “Only construction layout and staking” or “Only topographic mapping” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only construction layout and staking” or “Only topographic mapping” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-672"
  },
  {
    "id": "OR-213",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Accretion differs from avulsion in that accretion is:",
    "explanation": "Accretion is the gradual and imperceptible addition of land by natural water action. The boundary moves with the water. Avulsion is sudden (flood, earthquake) and the boundary does NOT move.",
    "hint": "Slow and imperceptible vs. sudden and dramatic.",
    "source": "2009 BLM Manual § 8-76, § 8-90 (Accretion vs. Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)",
    "choices": [
      {
        "id": "or213a",
        "choiceKey": "A",
        "text": "A gradual, imperceptible change where the boundary follows the water",
        "isCorrect": true
      },
      {
        "id": "or213b",
        "choiceKey": "B",
        "text": "A sudden change caused by flood or earthquake",
        "isCorrect": false
      },
      {
        "id": "or213c",
        "choiceKey": "C",
        "text": "An intentional change made by the landowner",
        "isCorrect": false
      },
      {
        "id": "or213d",
        "choiceKey": "D",
        "text": "A court-ordered boundary relocation",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4c"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 8-76, § 8-90 (Accretion vs. Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)",
      "steps": [
        "Slow and imperceptible vs. sudden and dramatic.",
        "Accretion is the gradual and imperceptible addition of land by natural water action. The boundary moves with the water. Avulsion is sudden (flood, earthquake) and the boundary does NOT move.",
        "Check: Slow and imperceptible vs. sudden and dramatic."
      ],
      "trap": "A common miss is choosing “A sudden change caused by flood or earthquake” or “An intentional change made by the landowner” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A sudden change caused by flood or earthquake” or “An intentional change made by the landowner” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 8-76, § 8-90 (Accretion vs. Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)"
  },
  {
    "id": "OR-301",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under Oregon subdivision law, which statement best describes when a partition plat is required?",
    "explanation": "A partition plat is required when land is partitioned as defined by ORS 92.010 and must be surveyed and platted under ORS 92.050-.060 before recordation. Deeds alone do not replace statutory plat requirements. Tax lot map updates are administrative, not statutory substitutes. Lot count drives subdivision vs partition classification, but qualifying partition actions still require compliance.",
    "hint": "Start with definitions, then move to the platting sections.",
    "source": "ORS 92.010; ORS 92.050; ORS 92.060",
    "citation": "ORS 92.010; ORS 92.050; ORS 92.060",
    "choices": [
      {
        "id": "or301a",
        "choiceKey": "A",
        "text": "A partition plat is optional if all parties consent in writing",
        "isCorrect": false
      },
      {
        "id": "or301b",
        "choiceKey": "B",
        "text": "A partition plat is required for partition actions governed by ORS 92 before recording resulting parcels",
        "isCorrect": true
      },
      {
        "id": "or301c",
        "choiceKey": "C",
        "text": "A partition plat is only required when a new public road is dedicated",
        "isCorrect": false
      },
      {
        "id": "or301d",
        "choiceKey": "D",
        "text": "A partition plat is never required when county GIS can depict the parcels",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2a",
      "cor2d",
      "c23"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.010; ORS 92.050; ORS 92.060",
      "steps": [
        "Start with definitions, then move to the platting sections.",
        "A partition plat is required when land is partitioned as defined by ORS 92.010 and must be surveyed and platted under ORS 92.050-.060 before recordation. Deeds alone do not replace statutory plat requirements. Tax lot map updates are administrative, not statutory substitutes. Lot count drives subdivision vs partition classification, but qualifying partition actions still require compliance.",
        "Check: Start with definitions, then move to the platting sections."
      ],
      "trap": "A common miss is choosing “A partition plat is optional if all parties consent in writing” or “A partition plat is only required when a new public road is dedicated” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A partition plat is optional if all parties consent in writing” or “A partition plat is only required when a new public road is dedicated” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR-302",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which office is statutorily central to Oregon survey record maintenance and filing oversight at the county level?",
    "explanation": "County surveyor duties under ORS chapter 209 include maintaining survey records and related county surveying functions. Tax assessment mapping is different from survey record duties. OSBEELS licenses practitioners but does not maintain county archives. Circuit courts adjudicate disputes but do not perform routine filing.",
    "hint": "County survey records and filing oversight are county-surveyor duties under ORS 209.",
    "source": "ORS 209.070; ORS 209.250",
    "citation": "ORS 209.070; ORS 209.250",
    "choices": [
      {
        "id": "or302a",
        "choiceKey": "A",
        "text": "County surveyor",
        "isCorrect": true
      },
      {
        "id": "or302b",
        "choiceKey": "B",
        "text": "County assessor only",
        "isCorrect": false
      },
      {
        "id": "or302c",
        "choiceKey": "C",
        "text": "OSBEELS directly",
        "isCorrect": false
      },
      {
        "id": "or302d",
        "choiceKey": "D",
        "text": "Circuit court clerk",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor2b",
      "cor2d",
      "c23"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.070; ORS 209.250",
      "steps": [
        "Match the duty to the office: county survey records live under ORS 209, not licensing or tax mapping.",
        "County surveyor duties under ORS chapter 209 include maintaining survey records and related county surveying functions. Tax assessment mapping is different from survey record duties. OSBEELS licenses practitioners but does not maintain county archives. Circuit courts adjudicate disputes but do not perform routine filing.",
        "OSBEELS licenses surveyors. The county surveyor keeps the county survey records."
      ],
      "trap": "Sending a filing or archive question to OSBEELS, the assessor, or the circuit court clerk."
    },
    "trapNote": "Sending a filing or archive question to OSBEELS, the assessor, or the circuit court clerk.",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR-303",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 4,
    "type": "single",
    "prompt": "For an Oregon adverse possession claim under modern statute, which element is explicitly required?",
    "explanation": "ORS 105.620 requires open/notorious, exclusive, hostile, continuous possession for 10 years, plus honest belief of actual ownership at inception. 7 years is not the statutory period. Occasional permissive use fails hostility/continuity. Written color of title is not universally required.",
    "hint": "The Oregon statute is specific on duration and state of mind.",
    "source": "ORS 105.620",
    "citation": "ORS 105.620",
    "choices": [
      {
        "id": "or303a",
        "choiceKey": "A",
        "text": "Continuous possession for at least 7 years",
        "isCorrect": false
      },
      {
        "id": "or303b",
        "choiceKey": "B",
        "text": "Continuous possession for at least 10 years with honest belief of actual ownership when possession began",
        "isCorrect": true
      },
      {
        "id": "or303c",
        "choiceKey": "C",
        "text": "Any intermittent use if neighbors do not object",
        "isCorrect": false
      },
      {
        "id": "or303d",
        "choiceKey": "D",
        "text": "Proof that claimant paid rent to record owner",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4a",
      "c4",
      "c14"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620",
      "steps": [
        "The Oregon statute is specific on duration and state of mind.",
        "ORS 105.620 requires open/notorious, exclusive, hostile, continuous possession for 10 years, plus honest belief of actual ownership at inception. 7 years is not the statutory period. Occasional permissive use fails hostility/continuity. Written color of title is not universally required.",
        "Check: The Oregon statute is specific on duration and state of mind."
      ],
      "trap": "A common miss is choosing “Continuous possession for at least 7 years” or “Any intermittent use if neighbors do not object” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Continuous possession for at least 7 years” or “Any intermittent use if neighbors do not object” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "DG-304",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "A survey report lists Oregon State Plane coordinates but does not identify datum/epoch. What is the best professional response?",
    "explanation": "Coordinate values are datum-dependent. A professional report should identify the governing datum/realization and epoch. Projection alone is insufficient. County location does not guarantee datum consistency. Instrument class does not remove datum disclosure requirements.",
    "hint": "State Plane numbers are meaningless without their reference frame.",
    "source": "ORS 209.250",
    "citation": "ORS 209.250",
    "choices": [
      {
        "id": "dg304a",
        "choiceKey": "A",
        "text": "Accept it; State Plane implies a single universal datum",
        "isCorrect": false
      },
      {
        "id": "dg304b",
        "choiceKey": "B",
        "text": "Require identification of datum/realization and epoch before relying on the coordinates",
        "isCorrect": true
      },
      {
        "id": "dg304c",
        "choiceKey": "C",
        "text": "Use county tax map coordinates as the legal datum substitute",
        "isCorrect": false
      },
      {
        "id": "dg304d",
        "choiceKey": "D",
        "text": "Ignore datum if GNSS equipment was survey-grade",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5a",
      "cor5b",
      "c29",
      "c30"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250",
      "steps": [
        "State Plane numbers are meaningless without their reference frame.",
        "Coordinate values are datum-dependent. A professional report should identify the governing datum/realization and epoch. Projection alone is insufficient. County location does not guarantee datum consistency. Instrument class does not remove datum disclosure requirements.",
        "Check: State Plane numbers are meaningless without their reference frame."
      ],
      "trap": "A common miss is choosing “Accept it; State Plane implies a single universal datum” or “Use county tax map coordinates as the legal datum substitute” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Accept it; State Plane implies a single universal datum” or “Use county tax map coordinates as the legal datum substitute” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PLSS-305",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "When original PLSS corner evidence is found and credible, what is the proper restoration priority?",
    "explanation": "Under BLM principles, original monumented evidence controls over proportionate calculations. Measurements are subordinate to original controlling evidence. GNSS precision does not supersede legal priority of original evidence. Record bearings alone do not outrank existent original corner evidence.",
    "hint": "Monuments first, math second.",
    "source": "2009 BLM Manual § 4-2, § 6-11",
    "citation": "2009 BLM Manual § 4-2, § 6-11",
    "choices": [
      {
        "id": "plss305a",
        "choiceKey": "A",
        "text": "Accept original corner evidence as controlling if authenticated",
        "isCorrect": true
      },
      {
        "id": "plss305b",
        "choiceKey": "B",
        "text": "Always apply double proportion before evaluating found evidence",
        "isCorrect": false
      },
      {
        "id": "plss305c",
        "choiceKey": "C",
        "text": "Replace all historic corners with GNSS-derived positions",
        "isCorrect": false
      },
      {
        "id": "plss305d",
        "choiceKey": "D",
        "text": "Use deed distance averages as first priority",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1a",
      "cor1c",
      "c23",
      "c25",
      "c7"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 4-2, § 6-11",
      "steps": [
        "Monuments first, math second.",
        "Under BLM principles, original monumented evidence controls over proportionate calculations. Measurements are subordinate to original controlling evidence. GNSS precision does not supersede legal priority of original evidence. Record bearings alone do not outrank existent original corner evidence.",
        "Check: Monuments first, math second."
      ],
      "trap": "A common miss is choosing “Always apply double proportion before evaluating found evidence” or “Replace all historic corners with GNSS-derived positions” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Always apply double proportion before evaluating found evidence” or “Replace all historic corners with GNSS-derived positions” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "blm-lost"
  },
  {
    "id": "DLC-306",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 4,
    "type": "single",
    "prompt": "A deed calls to a Donation Land Claim line and also gives a conflicting measured distance. Which boundary principle controls?",
    "explanation": "Calls to controlling monuments/recognized lines (including established claim boundaries) prevail over conflicting distance calls. Distance is lower dignity. Tax maps are not controlling legal instruments. Private intent cannot override legal interpretation of deed calls absent reformation.",
    "hint": "Apply dignity of calls.",
    "source": "BLM Manual 2009, §7-5; ORS 93.310",
    "citation": "BLM Manual 2009, §7-5; ORS 93.310",
    "choices": [
      {
        "id": "dlc306a",
        "choiceKey": "A",
        "text": "Measured distance controls because it is numeric and objective",
        "isCorrect": false
      },
      {
        "id": "dlc306b",
        "choiceKey": "B",
        "text": "Tax lot map depiction controls if recently updated",
        "isCorrect": false
      },
      {
        "id": "dlc306c",
        "choiceKey": "C",
        "text": "The called-for claim line/monument controls before conflicting distance",
        "isCorrect": true
      },
      {
        "id": "dlc306d",
        "choiceKey": "D",
        "text": "Use whichever interpretation yields larger acreage",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor1b",
      "cor3c",
      "c23",
      "c14",
      "c24"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "BLM Manual 2009, §7-5; ORS 93.310",
      "steps": [
        "Apply dignity of calls.",
        "Calls to controlling monuments/recognized lines (including established claim boundaries) prevail over conflicting distance calls. Distance is lower dignity. Tax maps are not controlling legal instruments. Private intent cannot override legal interpretation of deed calls absent reformation.",
        "Check: Apply dignity of calls."
      ],
      "trap": "A common miss is choosing “Measured distance controls because it is numeric and objective” or “Tax lot map depiction controls if recently updated” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Measured distance controls because it is numeric and objective” or “Tax lot map depiction controls if recently updated” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "PD-307",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which curve description is minimally complete for a boundary that follows a circular arc?",
    "explanation": "A legally defensible curve call identifies direction and sufficient geometric elements (radius, arc length, often with central angle/chord data) to locate it unambiguously. \"To a point\" gives no geometry. Bearing-only lacks curvature definition. Area statement alone cannot fix boundary geometry.",
    "hint": "A curve needs geometry, not just a destination.",
    "source": "ORS 93.310",
    "citation": "ORS 93.310",
    "choices": [
      {
        "id": "pd307a",
        "choiceKey": "A",
        "text": "Thence along a curve to a point",
        "isCorrect": false
      },
      {
        "id": "pd307b",
        "choiceKey": "B",
        "text": "Thence along a 300.00-foot radius curve left, arc length 120.00 feet",
        "isCorrect": true
      },
      {
        "id": "pd307c",
        "choiceKey": "C",
        "text": "Thence northerly by curve",
        "isCorrect": false
      },
      {
        "id": "pd307d",
        "choiceKey": "D",
        "text": "Thence with roadway, containing 0.25 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a",
      "cor3b",
      "c23",
      "c24"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 93.310",
      "steps": [
        "A curve needs geometry, not just a destination.",
        "A legally defensible curve call identifies direction and sufficient geometric elements (radius, arc length, often with central angle/chord data) to locate it unambiguously. \"To a point\" gives no geometry. Bearing-only lacks curvature definition. Area statement alone cannot fix boundary geometry.",
        "Check: A curve needs geometry, not just a destination."
      ],
      "trap": "A common miss is choosing “Thence along a curve to a point” or “Thence northerly by curve” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Thence along a curve to a point” or “Thence northerly by curve” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-93"
  },
  {
    "id": "PD-308",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "In a metes-and-bounds legal description, which component most directly establishes where the parcel begins?",
    "explanation": "The Point of Beginning (POB) establishes the starting location for the boundary traverse. Area is descriptive but not a controlling start location. Tax account identifiers are administrative. Owner name is not a geometric control element.",
    "hint": "Where does the traverse start?",
    "source": "ORS 93.310",
    "citation": "ORS 93.310",
    "choices": [
      {
        "id": "pd308a",
        "choiceKey": "A",
        "text": "Point of Beginning call tied to identifiable evidence",
        "isCorrect": true
      },
      {
        "id": "pd308b",
        "choiceKey": "B",
        "text": "Statement of gross acreage only",
        "isCorrect": false
      },
      {
        "id": "pd308c",
        "choiceKey": "C",
        "text": "County tax lot number",
        "isCorrect": false
      },
      {
        "id": "pd308d",
        "choiceKey": "D",
        "text": "Current grantor mailing address",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor3a",
      "c23",
      "c24"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 93.310",
      "steps": [
        "Where does the traverse start?",
        "The Point of Beginning (POB) establishes the starting location for the boundary traverse. Area is descriptive but not a controlling start location. Tax account identifiers are administrative. Owner name is not a geometric control element.",
        "Check: Where does the traverse start?."
      ],
      "trap": "A common miss is choosing “Statement of gross acreage only” or “County tax lot number” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Statement of gross acreage only” or “County tax lot number” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-93"
  },
  {
    "id": "UT-309",
    "examIds": [
      "ps",
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 4,
    "type": "multi",
    "prompt": "Select all that are generally associated with proving a prescriptive easement claim in Oregon.",
    "explanation": "Prescriptive easement requires open/notorious use, adverse/hostile use under claim of right, and continuity for the prescriptive period. Permission defeats adversity. A recorded deed grant is express easement creation, not unwritten transfer.",
    "hint": "A prescriptive easement needs open, adverse, continuous use. Permission or a deed grant is a different theory.",
    "source": "Thompson v. Scott, 270 Or 542 (1974)",
    "citation": "Thompson v. Scott, 270 Or 542 (1974)",
    "choices": [
      {
        "id": "ut309a",
        "choiceKey": "A",
        "text": "Open and notorious use",
        "isCorrect": true
      },
      {
        "id": "ut309b",
        "choiceKey": "B",
        "text": "Use by express permission from owner",
        "isCorrect": false
      },
      {
        "id": "ut309c",
        "choiceKey": "C",
        "text": "Continuous adverse use for the statutory period",
        "isCorrect": true
      },
      {
        "id": "ut309d",
        "choiceKey": "D",
        "text": "Recorded easement deed from owner",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor4b",
      "cor4d",
      "c4",
      "c14"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Thompson v. Scott, 270 Or 542 (1974)",
      "steps": [
        "List the prescriptive-easement elements, then drop any choice that is permission or a recorded grant.",
        "Prescriptive easement requires open/notorious use, adverse/hostile use under claim of right, and continuity for the prescriptive period. Permission defeats adversity. A recorded deed grant is express easement creation, not unwritten transfer.",
        "Open, adverse, continuous use supports prescription. Permission or a deed grant is a different theory."
      ],
      "trap": "Checking a recorded easement deed or a permitted use as if it proved prescription."
    },
    "trapNote": "Checking a recorded easement deed or a permitted use as if it proved prescription."
  },
  {
    "id": "DG-310",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "A project combines elevations from two surveys. One references NAVD88 and the other leaves vertical datum unstated. What is the best professional action?",
    "explanation": "Vertical data should not be merged when datum control is unknown. The unstated dataset must be resolved to a known vertical datum before integration. Unit matching alone does not resolve datum mismatch. County location does not guarantee shared vertical reference. Averaging incompatible elevations creates systematic error.",
    "hint": "Unstated vertical datum is a red flag.",
    "source": "ORS 209.250",
    "citation": "ORS 209.250",
    "choices": [
      {
        "id": "dg310a",
        "choiceKey": "A",
        "text": "Combine directly if both are in feet",
        "isCorrect": false
      },
      {
        "id": "dg310b",
        "choiceKey": "B",
        "text": "Treat unstated vertical datum as NAVD88 by default",
        "isCorrect": false
      },
      {
        "id": "dg310c",
        "choiceKey": "C",
        "text": "Pause integration and resolve the unstated vertical datum before use",
        "isCorrect": true
      },
      {
        "id": "dg310d",
        "choiceKey": "D",
        "text": "Average both elevation sets to neutralize datum error",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "cor5b",
      "cor5c",
      "c29",
      "c30",
      "c23"
    ],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250",
      "steps": [
        "Unstated vertical datum is a red flag.",
        "Vertical data should not be merged when datum control is unknown. The unstated dataset must be resolved to a known vertical datum before integration. Unit matching alone does not resolve datum mismatch. County location does not guarantee shared vertical reference. Averaging incompatible elevations creates systematic error.",
        "Check: Unstated vertical datum is a red flag."
      ],
      "trap": "A common miss is choosing “Combine directly if both are in feet” or “Treat unstated vertical datum as NAVD88 by default” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Combine directly if both are in feet” or “Treat unstated vertical datum as NAVD88 by default” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "MATH-301",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "A 60 ft × 120 ft rectangular lot has one corner replaced by a curve with radius 20 ft and central angle 90°. The lot area (sq ft) is most nearly:",
    "explanation": "Full rectangle = 60×120 = 7,200. Remove the 20×20 square corner = 7,200−400 = 6,800. Add back the quarter-circle = π(20²)/4 = 314.16. Total = 6,800 + 314 ≈ 7,114.",
    "hint": "Subtract the square corner, add back the quarter circle.",
    "source": "NCEES FS Reference Handbook — Plane Geometry (Circular Sectors & Composite Areas)",
    "choices": [
      {
        "id": "ma301a",
        "choiceKey": "A",
        "text": "6,886",
        "isCorrect": false
      },
      {
        "id": "ma301b",
        "choiceKey": "B",
        "text": "7,200",
        "isCorrect": false
      },
      {
        "id": "ma301c",
        "choiceKey": "C",
        "text": "7,114",
        "isCorrect": true
      },
      {
        "id": "ma301d",
        "choiceKey": "D",
        "text": "6,872",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c16",
      "c9"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Plane Geometry (Circular Sectors & Composite Areas)",
      "steps": [
        "Subtract the square corner, add back the quarter circle.",
        "Full rectangle = 60×120 = 7,200. Remove the 20×20 square corner = 7,200−400 = 6,800. Add back the quarter-circle = π(20²)/4 = 314.16. Total = 6,800 + 314 ≈ 7,114.",
        "Check: Subtract the square corner, add back the quarter circle."
      ],
      "trap": "A common miss is choosing “6,886” or “7,200” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “6,886” or “7,200” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Plane Geometry (Circular Sectors & Composite Areas)"
  },
  {
    "id": "MATH-302",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "A triangular parcel has angles 50°, 55°, and 75°. Side c (opposite 75°) must create a 1-acre parcel. Using Area = c²·sin(A)·sin(B) / (2·sin(C)), what is c (ft)?",
    "explanation": "43,560 = c²·sin50·sin55 / (2·sin75). c² = 2·43,560·sin75 / (sin50·sin55) = 2·43,560·0.9659 / (0.7660·0.8192) = 84,164.7 / 0.6276 = 134,104. c = √134,104 ≈ 366.2 ft.",
    "hint": "Rearrange the triangle area formula solving for c.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Triangle Area from Angles & Side)",
    "choices": [
      {
        "id": "ma302a",
        "choiceKey": "A",
        "text": "299.96 ft",
        "isCorrect": false
      },
      {
        "id": "ma302b",
        "choiceKey": "B",
        "text": "352.84 ft",
        "isCorrect": false
      },
      {
        "id": "ma302c",
        "choiceKey": "C",
        "text": "358.73 ft",
        "isCorrect": false
      },
      {
        "id": "ma302d",
        "choiceKey": "D",
        "text": "366.20 ft",
        "isCorrect": true
      }
    ],
    "conceptIds": [
      "c1",
      "c16"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Triangle Area from Angles & Side)",
      "steps": [
        "Rearrange the triangle area formula solving for c.",
        "43,560 = c²·sin50·sin55 / (2·sin75). c² = 2·43,560·sin75 / (sin50·sin55) = 2·43,560·0.9659 / (0.7660·0.8192) = 84,164.7 / 0.6276 = 134,104. c = √134,104 ≈ 366.2 ft.",
        "Check: Rearrange the triangle area formula solving for c."
      ],
      "trap": "A common miss is choosing “299.96 ft” or “352.84 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “299.96 ft” or “352.84 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Triangle Area from Angles & Side)"
  },
  {
    "id": "MATH-303",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "The equation of a circle centered at (5, −2) with radius 4 is:",
    "explanation": "(x−h)² + (y−k)² = r². With h=5, k=−2, r=4: (x−5)² + (y+2)² = 16, or (x−5)² + (y+2)² − 16 = 0.",
    "hint": "Remember (y−(−2)) = (y+2), and r² = 16 not 4.",
    "source": "NCEES FS Reference Handbook — Analytic Geometry (Equation of a Circle)",
    "choices": [
      {
        "id": "ma303a",
        "choiceKey": "A",
        "text": "(x−5)² + (y−2)² − 4 = 0",
        "isCorrect": false
      },
      {
        "id": "ma303b",
        "choiceKey": "B",
        "text": "(x+5)² + (y+2)² − 4 = 0",
        "isCorrect": false
      },
      {
        "id": "ma303c",
        "choiceKey": "C",
        "text": "(x−5)² + (y+2)² − 16 = 0",
        "isCorrect": true
      },
      {
        "id": "ma303d",
        "choiceKey": "D",
        "text": "(x−5)² + (y+2)² + 16 = 0",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Analytic Geometry (Equation of a Circle)",
      "steps": [
        "Remember (y−(−2)) = (y+2), and r² = 16 not 4.",
        "(x−h)² + (y−k)² = r². With h=5, k=−2, r=4: (x−5)² + (y+2)² = 16, or (x−5)² + (y+2)² − 16 = 0.",
        "Check: Remember (y−(−2)) = (y+2), and r² = 16 not 4."
      ],
      "trap": "A common miss is choosing “(x−5)² + (y−2)² − 4 = 0” or “(x+5)² + (y+2)² − 4 = 0” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “(x−5)² + (y−2)² − 4 = 0” or “(x+5)² + (y+2)² − 4 = 0” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Analytic Geometry (Equation of a Circle)"
  },
  {
    "id": "ERR-301",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "A rectangular lot measures 120.00 ± 0.04 ft by 144.00 ± 0.05 ft. The area error is most nearly:",
    "explanation": "Error propagation for products: σ_A = √((144×0.04)² + (120×0.05)²) = √(5.76² + 6.0²) = √(33.18 + 36.0) = √69.18 ≈ 8.3 sq ft.",
    "hint": "For multiplication: multiply each side by the OTHER side's error, then RSS.",
    "source": "NCEES FS Reference Handbook — Error Propagation (Area Product); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
    "choices": [
      {
        "id": "er301a",
        "choiceKey": "A",
        "text": "±4.7 sq ft",
        "isCorrect": false
      },
      {
        "id": "er301b",
        "choiceKey": "B",
        "text": "±8.3 sq ft",
        "isCorrect": true
      },
      {
        "id": "er301c",
        "choiceKey": "C",
        "text": "±49.7 sq ft",
        "isCorrect": false
      },
      {
        "id": "er301d",
        "choiceKey": "D",
        "text": "±87 sq ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c12",
      "c6"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Error Propagation (Area Product); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)",
      "steps": [
        "For multiplication: multiply each side by the OTHER side's error, then RSS.",
        "Error propagation for products: σ_A = √((144×0.04)² + (120×0.05)²) = √(5.76² + 6.0²) = √(33.18 + 36.0) = √69.18 ≈ 8.3 sq ft.",
        "Check: For multiplication: multiply each side by the OTHER side's error, then RSS."
      ],
      "trap": "A common miss is choosing “±4.7 sq ft” or “±49.7 sq ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “±4.7 sq ft” or “±49.7 sq ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Error Propagation (Area Product); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 3)"
  },
  {
    "id": "ERR-302",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-math",
    "difficulty": 4,
    "type": "single",
    "prompt": "An angle is measured 12 times. The standard deviation of a single observation is ±3.05\". The standard deviation of the mean is most nearly:",
    "explanation": "σ_mean = σ/√n = 3.05/√12 = 3.05/3.464 = ±0.88\". Round to ±0.9\".",
    "hint": "Divide σ by the square root of n.",
    "source": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf (15th ed., Ch. 3)",
    "choices": [
      {
        "id": "er302a",
        "choiceKey": "A",
        "text": "±0.9\"",
        "isCorrect": true
      },
      {
        "id": "er302b",
        "choiceKey": "B",
        "text": "±1.5\"",
        "isCorrect": false
      },
      {
        "id": "er302c",
        "choiceKey": "C",
        "text": "±2.8\"",
        "isCorrect": false
      },
      {
        "id": "er302d",
        "choiceKey": "D",
        "text": "±3.3\"",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c6"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf (15th ed., Ch. 3)",
      "steps": [
        "Divide σ by the square root of n.",
        "σ_mean = σ/√n = 3.05/√12 = 3.05/3.464 = ±0.88\". Round to ±0.9\".",
        "Check: Divide σ by the square root of n."
      ],
      "trap": "A common miss is choosing “±1.5\"” or “±2.8\"” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “±1.5\"” or “±2.8\"” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Error Theory (Standard Deviation of the Mean); Ghilani & Wolf (15th ed., Ch. 3)"
  },
  {
    "id": "FS-301",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "BM A elevation is 644.00 ft. BS = 8.76, FS = 3.21. If the rod at the FS point is tilted 10° from vertical, the correct elevation of BM B is:",
    "explanation": "HI = 644.00 + 8.76 = 652.76. True FS reading = 3.21 × cos10° = 3.21 × 0.9848 = 3.16. BM B = 652.76 − 3.16 = 649.60 ft.",
    "hint": "A tilted rod reads too high. Multiply FS by cosine of tilt angle.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Rod Plumbliness Error in Leveling)",
    "choices": [
      {
        "id": "fs301a",
        "choiceKey": "A",
        "text": "638.40 ft",
        "isCorrect": false
      },
      {
        "id": "fs301b",
        "choiceKey": "B",
        "text": "649.50 ft",
        "isCorrect": false
      },
      {
        "id": "fs301c",
        "choiceKey": "C",
        "text": "649.55 ft",
        "isCorrect": false
      },
      {
        "id": "fs301d",
        "choiceKey": "D",
        "text": "649.60 ft",
        "isCorrect": true
      }
    ],
    "conceptIds": [
      "c28",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Rod Plumbliness Error in Leveling)",
      "steps": [
        "A tilted rod reads too high. Multiply FS by cosine of tilt angle.",
        "HI = 644.00 + 8.76 = 652.76. True FS reading = 3.21 × cos10° = 3.21 × 0.9848 = 3.16. BM B = 652.76 − 3.16 = 649.60 ft.",
        "Check: A tilted rod reads too high. Multiply FS by cosine of tilt angle."
      ],
      "trap": "A common miss is choosing “638.40 ft” or “649.50 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “638.40 ft” or “649.50 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 4–5 — Rod Plumbliness Error in Leveling)"
  },
  {
    "id": "FS-302",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "Two brass monuments have a known separation of 99.96 ft. A tape reads 99.99 ft between them. What is the true tape length between the 0 and 100 marks?",
    "explanation": "By proportion: 99.96/99.99 = x/100.00. x = 100.00 × 99.96/99.99 = 99.97 ft. The tape is slightly long.",
    "hint": "Set up a proportion: known/measured = x/nominal.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 6 — Taping Standardization & Calibration)",
    "choices": [
      {
        "id": "fs302a",
        "choiceKey": "A",
        "text": "99.95 ft",
        "isCorrect": false
      },
      {
        "id": "fs302b",
        "choiceKey": "B",
        "text": "99.97 ft",
        "isCorrect": true
      },
      {
        "id": "fs302c",
        "choiceKey": "C",
        "text": "100.03 ft",
        "isCorrect": false
      },
      {
        "id": "fs302d",
        "choiceKey": "D",
        "text": "Cannot be determined",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c27",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 6 — Taping Standardization & Calibration)",
      "steps": [
        "Set up a proportion: known/measured = x/nominal.",
        "By proportion: 99.96/99.99 = x/100.00. x = 100.00 × 99.96/99.99 = 99.97 ft. The tape is slightly long.",
        "Check: Set up a proportion: known/measured = x/nominal."
      ],
      "trap": "A common miss is choosing “99.95 ft” or “100.03 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “99.95 ft” or “100.03 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 6 — Taping Standardization & Calibration)"
  },
  {
    "id": "FS-303",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 4,
    "type": "single",
    "prompt": "Direct and reverse zenith angles read D=36°12'18\" and R=323°47'36\". The index error is:",
    "explanation": "D+R should = 360°. Sum = 36°12'18\" + 323°47'36\" = 359°59'54\". Short by 6\". Index error = 6\"/2 = 3\" per reading. Adjusted D = 36°12'21\".",
    "hint": "D+R should equal exactly 360°. The difference split equally is the index error.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Zenith Angle Index Error)",
    "choices": [
      {
        "id": "fs303a",
        "choiceKey": "A",
        "text": "3\" (readings are 6\" short of 360°)",
        "isCorrect": true
      },
      {
        "id": "fs303b",
        "choiceKey": "B",
        "text": "6\" (full discrepancy)",
        "isCorrect": false
      },
      {
        "id": "fs303c",
        "choiceKey": "C",
        "text": "0\" (no error)",
        "isCorrect": false
      },
      {
        "id": "fs303d",
        "choiceKey": "D",
        "text": "12\" (doubled discrepancy)",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c27",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Zenith Angle Index Error)",
      "steps": [
        "D+R should equal exactly 360°. The difference split equally is the index error.",
        "D+R should = 360°. Sum = 36°12'18\" + 323°47'36\" = 359°59'54\". Short by 6\". Index error = 6\"/2 = 3\" per reading. Adjusted D = 36°12'21\".",
        "Check: D+R should equal exactly 360°. The difference split equally is the index error."
      ],
      "trap": "A common miss is choosing “6\" (full discrepancy)” or “0\" (no error)” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “6\" (full discrepancy)” or “0\" (no error)” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 8 — Zenith Angle Index Error)"
  },
  {
    "id": "FS-304",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 4,
    "type": "single",
    "prompt": "Leveling uphill with BS=200 ft and FS=150 ft, line of sight is inclined upward 0.012 ft per 100 ft. Over 20 setups, the measured ΔElev is +50.035 ft. The corrected ΔElev is:",
    "explanation": "Per setup: BS error = 200×0.012/100 = 0.024. FS error = 150×0.012/100 = 0.018. Net per setup = 0.024−0.018 = 0.006 too much. Total = 20×0.006 = 0.12. Corrected = 50.035−0.12 = 49.915.",
    "hint": "Upward-inclined sight adds too much to both BS and FS, but unequally.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5 — Collimation Error with Unbalanced Sights)",
    "choices": [
      {
        "id": "fs304a",
        "choiceKey": "A",
        "text": "49.915 ft",
        "isCorrect": true
      },
      {
        "id": "fs304b",
        "choiceKey": "B",
        "text": "50.023 ft",
        "isCorrect": false
      },
      {
        "id": "fs304c",
        "choiceKey": "C",
        "text": "50.029 ft",
        "isCorrect": false
      },
      {
        "id": "fs304d",
        "choiceKey": "D",
        "text": "50.155 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c28",
      "c13",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5 — Collimation Error with Unbalanced Sights)",
      "steps": [
        "Upward-inclined sight adds too much to both BS and FS, but unequally.",
        "Per setup: BS error = 200×0.012/100 = 0.024. FS error = 150×0.012/100 = 0.018. Net per setup = 0.024−0.018 = 0.006 too much. Total = 20×0.006 = 0.12. Corrected = 50.035−0.12 = 49.915.",
        "Check: Upward-inclined sight adds too much to both BS and FS, but unequally."
      ],
      "trap": "A common miss is choosing “50.023 ft” or “50.029 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “50.023 ft” or “50.029 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 5 — Collimation Error with Unbalanced Sights)"
  },
  {
    "id": "FS-305",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "An EDM measures 1 mile at an elevation of 1 mile (5,280 ft). Earth's radius R = 20,906,000 ft. The sea-level distance is most nearly:",
    "explanation": "Sea level factor = R/(R+H) = 20,906,000/20,911,280 = 0.999747. SLD = 5,280 × 0.999747 = 5,278.67 ft.",
    "hint": "Multiply measured distance by R/(R+H).",
    "source": "NOAA Manual NOS NGS 5 (Elevation / Sea-Level Factor); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 20)",
    "choices": [
      {
        "id": "fs305a",
        "choiceKey": "A",
        "text": "5,270.02 ft",
        "isCorrect": false
      },
      {
        "id": "fs305b",
        "choiceKey": "B",
        "text": "5,278.67 ft",
        "isCorrect": true
      },
      {
        "id": "fs305c",
        "choiceKey": "C",
        "text": "5,280.00 ft",
        "isCorrect": false
      },
      {
        "id": "fs305d",
        "choiceKey": "D",
        "text": "5,281.33 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c27",
      "c13"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NOAA Manual NOS NGS 5 (Elevation / Sea-Level Factor); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 20)",
      "steps": [
        "Multiply measured distance by R/(R+H).",
        "Sea level factor = R/(R+H) = 20,906,000/20,911,280 = 0.999747. SLD = 5,280 × 0.999747 = 5,278.67 ft.",
        "Check: Multiply measured distance by R/(R+H)."
      ],
      "trap": "A common miss is choosing “5,270.02 ft” or “5,280.00 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “5,270.02 ft” or “5,280.00 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NOAA Manual NOS NGS 5 (Elevation / Sea-Level Factor); Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 20)"
  },
  {
    "id": "MATH-304",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which object subtends the greatest angle at your eye?",
    "explanation": "Compare size/distance ratios: Tree 18ft/300ft=0.060. House 12ft/180ft=0.067. Coin 0.5in/10in=0.050. Moon 2170mi/240000mi=0.009. The house has the greatest ratio.",
    "hint": "Divide each object's size by its distance. Largest ratio = largest angle.",
    "source": "NCEES FS Reference Handbook — Trigonometry (Small-Angle Approximation)",
    "choices": [
      {
        "id": "ma304a",
        "choiceKey": "A",
        "text": "A tree 18 ft tall at 100 yards",
        "isCorrect": false
      },
      {
        "id": "ma304b",
        "choiceKey": "B",
        "text": "A house 12 ft tall at 180 ft",
        "isCorrect": true
      },
      {
        "id": "ma304c",
        "choiceKey": "C",
        "text": "A ½-inch coin at 10 inches",
        "isCorrect": false
      },
      {
        "id": "ma304d",
        "choiceKey": "D",
        "text": "The 2,170-mile moon at 240,000 miles",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Trigonometry (Small-Angle Approximation)",
      "steps": [
        "Divide each object's size by its distance. Largest ratio = largest angle.",
        "Compare size/distance ratios: Tree 18ft/300ft=0.060. House 12ft/180ft=0.067. Coin 0.5in/10in=0.050. Moon 2170mi/240000mi=0.009. The house has the greatest ratio.",
        "Check: Divide each object's size by its distance. Largest ratio = largest angle."
      ],
      "trap": "A common miss is choosing “A tree 18 ft tall at 100 yards” or “A ½-inch coin at 10 inches” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A tree 18 ft tall at 100 yards” or “A ½-inch coin at 10 inches” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Trigonometry (Small-Angle Approximation)"
  },
  {
    "id": "MATH-305",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "The sum of the exterior angles of an 8-sided polygon is:",
    "explanation": "Sum of exterior angles = (n+2)×180 = (8+2)×180 = 1,800°. Alternatively, exterior angle = 360° for convex + interior sum.",
    "hint": "Formula: (n+2) × 180°.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 9 — Interior & Exterior Polygon Angles); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "ma305a",
        "choiceKey": "A",
        "text": "1,800°",
        "isCorrect": true
      },
      {
        "id": "ma305b",
        "choiceKey": "B",
        "text": "1,440°",
        "isCorrect": false
      },
      {
        "id": "ma305c",
        "choiceKey": "C",
        "text": "1,080°",
        "isCorrect": false
      },
      {
        "id": "ma305d",
        "choiceKey": "D",
        "text": "360°",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 9 — Interior & Exterior Polygon Angles); NCEES FS Reference Handbook",
      "steps": [
        "Formula: (n+2) × 180°.",
        "Sum of exterior angles = (n+2)×180 = (8+2)×180 = 1,800°. Alternatively, exterior angle = 360° for convex + interior sum.",
        "Check: Formula: (n+2) × 180°."
      ],
      "trap": "A common miss is choosing “1,440°” or “1,080°” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1,440°” or “1,080°” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 9 — Interior & Exterior Polygon Angles); NCEES FS Reference Handbook"
  },
  {
    "id": "MATH-306",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-math",
    "difficulty": 3,
    "type": "single",
    "prompt": "If A = B*C + D/C^2, where B=2, C=0.5, D=127, what is A?",
    "explanation": "Following order of operations: B*C = 2×0.5 = 1. C^2 = 0.25. D/C^2 = 127/0.25 = 508. A = 1 + 508 = 509.",
    "hint": "Exponent first, then multiply and divide left to right, then add.",
    "source": "NCEES FS Reference Handbook — Algebra & Order of Operations",
    "choices": [
      {
        "id": "ma306a",
        "choiceKey": "A",
        "text": "509",
        "isCorrect": true
      },
      {
        "id": "ma306b",
        "choiceKey": "B",
        "text": "512",
        "isCorrect": false
      },
      {
        "id": "ma306c",
        "choiceKey": "C",
        "text": "130,050",
        "isCorrect": false
      },
      {
        "id": "ma306d",
        "choiceKey": "D",
        "text": "299,081",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Algebra & Order of Operations",
      "steps": [
        "Exponent first, then multiply and divide left to right, then add.",
        "Following order of operations: B*C = 2×0.5 = 1. C^2 = 0.25. D/C^2 = 127/0.25 = 508. A = 1 + 508 = 509.",
        "Check: Exponent first, then multiply and divide left to right, then add."
      ],
      "trap": "A common miss is choosing “512” or “130,050” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “512” or “130,050” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Algebra & Order of Operations"
  },
  {
    "id": "T-301",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-cogo",
    "difficulty": 3,
    "type": "single",
    "prompt": "From Point A (100.00N, 100.00E) to Point E (−11.92N, 609.50E), the distance and bearing are most nearly:",
    "explanation": "ΔN = −11.92−100 = −111.92. ΔE = 609.50−100 = 509.50. Dist = √(111.92²+509.50²) = √(12526+259550) = √272076 ≈ 521.6 ft. Bearing angle = atan(509.50/111.92) = atan(4.553) = 77°37'. Direction: S (negative N) and E (positive E) = S 77°37' E.",
    "hint": "Compute ΔN and ΔE, then use inverse tangent.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "t301a",
        "choiceKey": "A",
        "text": "517.06 ft, S 80°06' E",
        "isCorrect": false
      },
      {
        "id": "t301b",
        "choiceKey": "B",
        "text": "521.65 ft, S 12°23' E",
        "isCorrect": false
      },
      {
        "id": "t301c",
        "choiceKey": "C",
        "text": "521.65 ft, S 77°37' E",
        "isCorrect": true
      },
      {
        "id": "t301d",
        "choiceKey": "D",
        "text": "517.06 ft, S 09°54' E",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c11",
      "c2",
      "c19"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook",
      "steps": [
        "Compute ΔN and ΔE, then use inverse tangent.",
        "ΔN = −11.92−100 = −111.92. ΔE = 609.50−100 = 509.50. Dist = √(111.92²+509.50²) = √(12526+259550) = √272076 ≈ 521.6 ft. Bearing angle = atan(509.50/111.92) = atan(4.553) = 77°37'. Direction: S (negative N) and E (positive E) = S 77°37' E.",
        "Check: Compute ΔN and ΔE, then use inverse tangent."
      ],
      "trap": "A common miss is choosing “517.06 ft, S 80°06' E” or “521.65 ft, S 12°23' E” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “517.06 ft, S 80°06' E” or “521.65 ft, S 12°23' E” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 10 — Coordinate Inverse); NCEES FS Reference Handbook"
  },
  {
    "id": "FS-306",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-level",
    "difficulty": 3,
    "type": "single",
    "prompt": "A sewer invert at MH1 is found at 1228.69 instead of design 1228.47. MH2 invert = 1229.27 at Sta 2+47.55. Grade stake elevation at Sta 1+25 is 1235.06. The cut to flowline is most nearly:",
    "explanation": "Rise = 1229.27−1228.69 = 0.58 over 247.55 ft. Grade = 0.58/247.55 = 0.002343 ft/ft. At Sta 1+25 (125 ft from MH1): invert = 1228.69 + 125×0.002343 = 1228.69 + 0.29 = 1228.98. Cut = 1235.06 − 1228.98 = 6.08 ft.",
    "hint": "Interpolate the revised grade at the stake station.",
    "source": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Sewer Grade & Cut Staking)",
    "choices": [
      {
        "id": "fs306a",
        "choiceKey": "A",
        "text": "5.98 ft",
        "isCorrect": false
      },
      {
        "id": "fs306b",
        "choiceKey": "B",
        "text": "6.08 ft",
        "isCorrect": true
      },
      {
        "id": "fs306c",
        "choiceKey": "C",
        "text": "6.18 ft",
        "isCorrect": false
      },
      {
        "id": "fs306d",
        "choiceKey": "D",
        "text": "6.25 ft",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c28",
      "c33"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Sewer Grade & Cut Staking)",
      "steps": [
        "Interpolate the revised grade at the stake station.",
        "Rise = 1229.27−1228.69 = 0.58 over 247.55 ft. Grade = 0.58/247.55 = 0.002343 ft/ft. At Sta 1+25 (125 ft from MH1): invert = 1228.69 + 125×0.002343 = 1228.69 + 0.29 = 1228.98. Cut = 1235.06 − 1228.98 = 6.08 ft.",
        "Check: Interpolate the revised grade at the stake station."
      ],
      "trap": "A common miss is choosing “5.98 ft” or “6.18 ft” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “5.98 ft” or “6.18 ft” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 23 — Sewer Grade & Cut Staking)"
  },
  {
    "id": "MATH-307",
    "examIds": [
      "fs"
    ],
    "topicId": "fs-math",
    "difficulty": 2,
    "type": "single",
    "prompt": "A thermometer reads 3°F too high and shows 46°F. The correct temperature in °C is most nearly:",
    "explanation": "Correct F = 46−3 = 43°F. C = 5/9 × (43−32) = 5/9 × 11 = 55/9 ≈ 6.1°C.",
    "hint": "First correct the reading, then convert.",
    "source": "NCEES FS Reference Handbook — Units & Temperature Conversion",
    "choices": [
      {
        "id": "ma307a",
        "choiceKey": "A",
        "text": "6.1°C",
        "isCorrect": true
      },
      {
        "id": "ma307b",
        "choiceKey": "B",
        "text": "7.8°C",
        "isCorrect": false
      },
      {
        "id": "ma307c",
        "choiceKey": "C",
        "text": "9.4°C",
        "isCorrect": false
      },
      {
        "id": "ma307d",
        "choiceKey": "D",
        "text": "25.2°C",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c17",
      "c21"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "NCEES FS Reference Handbook — Units & Temperature Conversion",
      "steps": [
        "First correct the reading, then convert.",
        "Correct F = 46−3 = 43°F. C = 5/9 × (43−32) = 5/9 × 11 = 55/9 ≈ 6.1°C.",
        "Check: First correct the reading, then convert."
      ],
      "trap": "A common miss is choosing “7.8°C” or “9.4°C” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “7.8°C” or “9.4°C” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NCEES FS Reference Handbook — Units & Temperature Conversion"
  },
  {
    "id": "BL-301",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "According to boundary law principles, \"what boundaries are\" vs \"where boundaries are\" is a distinction between:",
    "explanation": "What boundaries ARE is a question of law (legal interpretation of deeds, statutes, rights). Where boundaries ARE is a question of fact (physical location determined by survey evidence).",
    "hint": "One is decided by judges, the other by surveyors.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 — Law vs. Fact in Boundary Location)",
    "choices": [
      {
        "id": "bl301a",
        "choiceKey": "A",
        "text": "Law (what) vs. fact (where)",
        "isCorrect": true
      },
      {
        "id": "bl301b",
        "choiceKey": "B",
        "text": "Federal law vs. state law",
        "isCorrect": false
      },
      {
        "id": "bl301c",
        "choiceKey": "C",
        "text": "Original survey vs. retracement",
        "isCorrect": false
      },
      {
        "id": "bl301d",
        "choiceKey": "D",
        "text": "Written description vs. oral testimony",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23",
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 — Law vs. Fact in Boundary Location)",
      "steps": [
        "One is decided by judges, the other by surveyors.",
        "What boundaries ARE is a question of law (legal interpretation of deeds, statutes, rights). Where boundaries ARE is a question of fact (physical location determined by survey evidence).",
        "Check: One is decided by judges, the other by surveyors."
      ],
      "trap": "A common miss is choosing “Federal law vs. state law” or “Original survey vs. retracement” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Federal law vs. state law” or “Original survey vs. retracement” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 — Law vs. Fact in Boundary Location)"
  },
  {
    "id": "BL-302",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "In real property law, \"fee simple absolute\" means:",
    "explanation": "Fee simple absolute is the highest form of ownership. \"Fee\" = inheritable, \"simple\" = no restrictions on heirs, \"absolute\" = no conditions or time limits. It can continue forever.",
    "hint": "The most complete form of property ownership.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Estates in Land: Fee Simple Absolute)",
    "choices": [
      {
        "id": "bl302a",
        "choiceKey": "A",
        "text": "The highest and most complete form of property ownership, with no conditions or time limits",
        "isCorrect": true
      },
      {
        "id": "bl302b",
        "choiceKey": "B",
        "text": "An ownership that expires after a fixed term",
        "isCorrect": false
      },
      {
        "id": "bl302c",
        "choiceKey": "C",
        "text": "An easement that runs with the land",
        "isCorrect": false
      },
      {
        "id": "bl302d",
        "choiceKey": "D",
        "text": "A leasehold interest that can be inherited",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Estates in Land: Fee Simple Absolute)",
      "steps": [
        "The most complete form of property ownership.",
        "Fee simple absolute is the highest form of ownership. \"Fee\" = inheritable, \"simple\" = no restrictions on heirs, \"absolute\" = no conditions or time limits. It can continue forever.",
        "Check: The most complete form of property ownership."
      ],
      "trap": "A common miss is choosing “An ownership that expires after a fixed term” or “An easement that runs with the land” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “An ownership that expires after a fixed term” or “An easement that runs with the land” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Estates in Land: Fee Simple Absolute)"
  },
  {
    "id": "BL-303",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "An easement that permits one person to do something on another's land is called:",
    "explanation": "An affirmative (positive) easement permits the holder to perform acts on another's land (e.g., cross it, run utilities). The land benefiting is the dominant estate; the burdened land is the servient estate.",
    "hint": "An easement that lets the holder do something on another's land is affirmative, not negative.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Affirmative & Negative Easements)",
    "choices": [
      {
        "id": "bl303a",
        "choiceKey": "A",
        "text": "An affirmative (positive) easement",
        "isCorrect": true
      },
      {
        "id": "bl303b",
        "choiceKey": "B",
        "text": "A negative easement",
        "isCorrect": false
      },
      {
        "id": "bl303c",
        "choiceKey": "C",
        "text": "A license",
        "isCorrect": false
      },
      {
        "id": "bl303d",
        "choiceKey": "D",
        "text": "A covenant",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c4",
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Affirmative & Negative Easements)",
      "steps": [
        "Ask whether the easement lets the holder do something on the other parcel, or only stops the owner from doing something.",
        "An affirmative (positive) easement permits the holder to perform acts on another's land (e.g., cross it, run utilities). The land benefiting is the dominant estate; the burdened land is the servient estate.",
        "An affirmative easement permits an act, such as crossing the servient land. A negative easement restricts the owner."
      ],
      "trap": "Calling a permission-to-cross easement a covenant or a negative easement."
    },
    "trapNote": "Calling a permission-to-cross easement a covenant or a negative easement.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Affirmative & Negative Easements)"
  },
  {
    "id": "BL-304",
    "examIds": [
      "fs",
      "ps",
      "or"
    ],
    "topicId": "fs-bound",
    "difficulty": 3,
    "type": "single",
    "prompt": "How many original boundary surveys can exist for a single parcel?",
    "explanation": "Law provides for only ONE original survey and description of a parcel. All subsequent surveys are retracements that follow the footsteps of the original surveyor. The original survey controls.",
    "hint": "A parcel has one original survey. Later surveys retrace that original survey.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 & Ch. 4 — Original Surveys vs. Retracements)",
    "choices": [
      {
        "id": "bl304a",
        "choiceKey": "A",
        "text": "Only one — all subsequent surveys are retracements",
        "isCorrect": true
      },
      {
        "id": "bl304b",
        "choiceKey": "B",
        "text": "As many as there are recorded deeds",
        "isCorrect": false
      },
      {
        "id": "bl304c",
        "choiceKey": "C",
        "text": "Two — one by the original surveyor and one by the county",
        "isCorrect": false
      },
      {
        "id": "bl304d",
        "choiceKey": "D",
        "text": "There is no limit",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c23",
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 & Ch. 4 — Original Surveys vs. Retracements)",
      "steps": [
        "Ask how many original surveys a parcel can have, and what every later survey is doing.",
        "Law provides for only ONE original survey and description of a parcel. All subsequent surveys are retracements that follow the footsteps of the original surveyor. The original survey controls.",
        "There is one original survey. Later surveys retrace that original work; they do not create a new original."
      ],
      "trap": "Treating a resurvey or a new plat as a second original survey of the same parcel."
    },
    "trapNote": "Treating a resurvey or a new plat as a second original survey of the same parcel.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 1 & Ch. 4 — Original Surveys vs. Retracements)"
  },
  {
    "id": "BL-305",
    "examIds": [
      "fs",
      "ps"
    ],
    "topicId": "fs-bound",
    "difficulty": 2,
    "type": "single",
    "prompt": "Title is best defined as:",
    "explanation": "Title is the means or vehicle (usually documents like deeds) by which a person acquires an estate or interest in real property. It is not the property itself, nor is it synonymous with a boundary.",
    "hint": "It's the document/vehicle, not the land itself.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Title vs. Boundaries)",
    "choices": [
      {
        "id": "bl305a",
        "choiceKey": "A",
        "text": "The means or documents by which one acquires an estate in land",
        "isCorrect": true
      },
      {
        "id": "bl305b",
        "choiceKey": "B",
        "text": "The physical boundary of a parcel",
        "isCorrect": false
      },
      {
        "id": "bl305c",
        "choiceKey": "C",
        "text": "A survey monument set at a corner",
        "isCorrect": false
      },
      {
        "id": "bl305d",
        "choiceKey": "D",
        "text": "The appraised value of real property",
        "isCorrect": false
      }
    ],
    "conceptIds": [
      "c14"
    ],
    "walkthrough": {
      "problemType": "FS/PS fundamentals",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Title vs. Boundaries)",
      "steps": [
        "It's the document/vehicle, not the land itself.",
        "Title is the means or vehicle (usually documents like deeds) by which a person acquires an estate or interest in real property. It is not the property itself, nor is it synonymous with a boundary.",
        "Check: It's the document/vehicle, not the land itself."
      ],
      "trap": "A common miss is choosing “The physical boundary of a parcel” or “A survey monument set at a corner” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The physical boundary of a parcel” or “A survey monument set at a corner” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 2 — Title vs. Boundaries)"
  },
  {
    "id": "OR1-009",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 2,
    "type": "single",
    "prompt": "In PLSS, townships are numbered in relation to a baseline. Which direction does township numbering increase?",
    "explanation": "Townships are numbered North and South from the baseline. Township 1 North is immediately north of the baseline.",
    "hint": "Township numbers increase north and south from the baseline, starting at Township 1.",
    "source": "2009 BLM Manual § 3-3 (Township Numbering from Baseline)",
    "choices": [
      {
        "id": "or1-009-a",
        "choiceKey": "A",
        "text": "North and South from the baseline",
        "isCorrect": true
      },
      {
        "id": "or1-009-b",
        "choiceKey": "B",
        "text": "East and West from the principal meridian",
        "isCorrect": false
      },
      {
        "id": "or1-009-c",
        "choiceKey": "C",
        "text": "Only northward from the baseline",
        "isCorrect": false
      },
      {
        "id": "or1-009-d",
        "choiceKey": "D",
        "text": "From the nearest state capital",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-3 (Township Numbering from Baseline)",
      "steps": [
        "Place the baseline at zero, then number townships north and south from that line.",
        "Townships are numbered North and South from the baseline. Township 1 North is immediately north of the baseline.",
        "Township 1 North is the first township north of the baseline. Numbering does not start at a county line or the coast."
      ],
      "trap": "Numbering townships from a county seat, the coast, or the Willamette Stone as if it were a range line."
    },
    "trapNote": "Numbering townships from a county seat, the coast, or the Willamette Stone as if it were a range line.",
    "citation": "2009 BLM Manual § 3-3 (Township Numbering from Baseline)"
  },
  {
    "id": "OR1-010",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 2,
    "type": "single",
    "prompt": "Ranges in PLSS are numbered East and West from which reference line?",
    "explanation": "Ranges are numbered East and West from the principal meridian. Range 1 East is the first column east of the principal meridian.",
    "hint": "The meridian is the N-S reference line.",
    "source": "2009 BLM Manual § 3-3 (Range Numbering from Principal Meridian)",
    "choices": [
      {
        "id": "or1-010-a",
        "choiceKey": "A",
        "text": "The principal meridian",
        "isCorrect": true
      },
      {
        "id": "or1-010-b",
        "choiceKey": "B",
        "text": "The baseline",
        "isCorrect": false
      },
      {
        "id": "or1-010-c",
        "choiceKey": "C",
        "text": "The nearest correction line",
        "isCorrect": false
      },
      {
        "id": "or1-010-d",
        "choiceKey": "D",
        "text": "The state boundary",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-3 (Range Numbering from Principal Meridian)",
      "steps": [
        "The meridian is the N-S reference line.",
        "Ranges are numbered East and West from the principal meridian. Range 1 East is the first column east of the principal meridian.",
        "Check: The meridian is the N-S reference line."
      ],
      "trap": "A common miss is choosing “The baseline” or “The nearest correction line” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The baseline” or “The nearest correction line” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-3 (Range Numbering from Principal Meridian)"
  },
  {
    "id": "OR1-011",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "A standard township in PLSS contains how many sections?",
    "explanation": "A standard township contains 36 sections, each nominally 1 mile square (640 acres).",
    "hint": "Township = 6 miles × 6 miles = 36 sections.",
    "source": "2009 BLM Manual § 3-32 (Standard Township Layout — 36 Sections)",
    "choices": [
      {
        "id": "or1-011-a",
        "choiceKey": "A",
        "text": "36",
        "isCorrect": true
      },
      {
        "id": "or1-011-b",
        "choiceKey": "B",
        "text": "24",
        "isCorrect": false
      },
      {
        "id": "or1-011-c",
        "choiceKey": "C",
        "text": "16",
        "isCorrect": false
      },
      {
        "id": "or1-011-d",
        "choiceKey": "D",
        "text": "48",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-32 (Standard Township Layout — 36 Sections)",
      "steps": [
        "Township = 6 miles × 6 miles = 36 sections.",
        "A standard township contains 36 sections, each nominally 1 mile square (640 acres).",
        "Check: Township = 6 miles × 6 miles = 36 sections."
      ],
      "trap": "A common miss is choosing “24” or “16” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “24” or “16” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-32 (Standard Township Layout — 36 Sections)"
  },
  {
    "id": "OR1-012",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "Section 6 in a standard PLSS township is located in which corner of the township?",
    "explanation": "PLSS section numbering begins at Section 1 in the NE corner, proceeds west to Section 6 in the NW corner, then drops south and east in a boustrophedon (snake) pattern.",
    "hint": "Numbering starts NE, goes west.",
    "source": "2009 BLM Manual § 3-3 (Boustrophedon Section Numbering)",
    "choices": [
      {
        "id": "or1-012-a",
        "choiceKey": "A",
        "text": "Northwest",
        "isCorrect": true
      },
      {
        "id": "or1-012-b",
        "choiceKey": "B",
        "text": "Northeast",
        "isCorrect": false
      },
      {
        "id": "or1-012-c",
        "choiceKey": "C",
        "text": "Southwest",
        "isCorrect": false
      },
      {
        "id": "or1-012-d",
        "choiceKey": "D",
        "text": "Southeast",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-3 (Boustrophedon Section Numbering)",
      "steps": [
        "Numbering starts NE, goes west.",
        "PLSS section numbering begins at Section 1 in the NE corner, proceeds west to Section 6 in the NW corner, then drops south and east in a boustrophedon (snake) pattern.",
        "Check: Numbering starts NE, goes west."
      ],
      "trap": "A common miss is choosing “Northeast” or “Southwest” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Northeast” or “Southwest” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-3 (Boustrophedon Section Numbering)"
  },
  {
    "id": "OR1-013",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "In PLSS, where do deficiency sections (fractional sections) typically appear?",
    "explanation": "Deficiency sections appear along the north and west boundaries of a township, where the full 640-acre section cannot fit due to convergence or boundary irregularities.",
    "hint": "Shortages accumulate at the north and west edges.",
    "source": "2009 BLM Manual § 3-32, § 3-54, § 3-57 (Fractional Sections on North & West Boundaries)",
    "choices": [
      {
        "id": "or1-013-a",
        "choiceKey": "A",
        "text": "North and west boundaries of the township",
        "isCorrect": true
      },
      {
        "id": "or1-013-b",
        "choiceKey": "B",
        "text": "South and east boundaries",
        "isCorrect": false
      },
      {
        "id": "or1-013-c",
        "choiceKey": "C",
        "text": "All four boundaries equally",
        "isCorrect": false
      },
      {
        "id": "or1-013-d",
        "choiceKey": "D",
        "text": "Interior sections only",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-32, § 3-54, § 3-57 (Fractional Sections on North & West Boundaries)",
      "steps": [
        "Shortages accumulate at the north and west edges.",
        "Deficiency sections appear along the north and west boundaries of a township, where the full 640-acre section cannot fit due to convergence or boundary irregularities.",
        "Check: Shortages accumulate at the north and west edges."
      ],
      "trap": "A common miss is choosing “South and east boundaries” or “All four boundaries equally” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “South and east boundaries” or “All four boundaries equally” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-32, § 3-54, § 3-57 (Fractional Sections on North & West Boundaries)"
  },
  {
    "id": "OR1-014",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 2,
    "type": "single",
    "prompt": "The Willamette Meridian governs PLSS surveys in Oregon. Where is its initial point located?",
    "explanation": "The Willamette Meridian initial point is located on the summit of Willamette Stone, near Portland, Oregon. It controls all PLSS surveys in Oregon and Washington.",
    "hint": "Near Portland.",
    "source": "2009 BLM Manual § 3-6 & Table 3-1 (Willamette Meridian Initial Point, 1851)",
    "choices": [
      {
        "id": "or1-014-a",
        "choiceKey": "A",
        "text": "Near Portland, Oregon (Willamette Stone)",
        "isCorrect": true
      },
      {
        "id": "or1-014-b",
        "choiceKey": "B",
        "text": "Salem, Oregon",
        "isCorrect": false
      },
      {
        "id": "or1-014-c",
        "choiceKey": "C",
        "text": "Near Eugene, Oregon",
        "isCorrect": false
      },
      {
        "id": "or1-014-d",
        "choiceKey": "D",
        "text": "The Oregon-Washington border",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-6 & Table 3-1 (Willamette Meridian Initial Point, 1851)",
      "steps": [
        "Near Portland.",
        "The Willamette Meridian initial point is located on the summit of Willamette Stone, near Portland, Oregon. It controls all PLSS surveys in Oregon and Washington.",
        "Check: Near Portland."
      ],
      "trap": "A common miss is choosing “Salem, Oregon” or “Near Eugene, Oregon” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Salem, Oregon” or “Near Eugene, Oregon” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-6 & Table 3-1 (Willamette Meridian Initial Point, 1851)"
  },
  {
    "id": "OR1-015",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "What are Oregon Donation Land Claims (DLCs)?",
    "explanation": "Oregon DLCs are land grants issued under the Donation Land Act of 1850, allowing settlers to claim up to 320 acres (640 acres for married couples) in Oregon Territory. They predate the PLSS survey in many areas and are surveyed independently.",
    "hint": "Federal land grants, 1850s.",
    "source": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual Ch. V & VII",
    "choices": [
      {
        "id": "or1-015-a",
        "choiceKey": "A",
        "text": "Federal land grants issued under the Donation Land Act of 1850",
        "isCorrect": true
      },
      {
        "id": "or1-015-b",
        "choiceKey": "B",
        "text": "Tax-exempt parcels under Oregon law",
        "isCorrect": false
      },
      {
        "id": "or1-015-c",
        "choiceKey": "C",
        "text": "State trust lands granted to counties",
        "isCorrect": false
      },
      {
        "id": "or1-015-d",
        "choiceKey": "D",
        "text": "Homestead claims filed after 1900",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual Ch. V & VII",
      "steps": [
        "Federal land grants, 1850s.",
        "Oregon DLCs are land grants issued under the Donation Land Act of 1850, allowing settlers to claim up to 320 acres (640 acres for married couples) in Oregon Territory. They predate the PLSS survey in many areas and are surveyed independently.",
        "Check: Federal land grants, 1850s."
      ],
      "trap": "A common miss is choosing “Tax-exempt parcels under Oregon law” or “State trust lands granted to counties” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Tax-exempt parcels under Oregon law” or “State trust lands granted to counties” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Donation Land Claim Act of 1850 (9 Stat. 496); 2009 BLM Manual Ch. V & VII"
  },
  {
    "id": "OR1-016",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 4,
    "type": "single",
    "prompt": "In the BLM Manual 2009, what is the order of calls for restoring a lost GLO corner?",
    "explanation": "The order is: (1) original monuments (found or proven), (2) collateral evidence including field notes and plats, (3) testimony of credible witnesses, (4) proportionate measurement. Original evidence always prevails.",
    "hint": "Original monuments > field notes > testimony > proportion.",
    "source": "2009 BLM Manual § 6-11 to § 6-26, § 7-2 (Order of Evidence in Corner Restoration)",
    "choices": [
      {
        "id": "or1-016-a",
        "choiceKey": "A",
        "text": "Original monuments, collateral evidence, testimony, proportionate measurement",
        "isCorrect": true
      },
      {
        "id": "or1-016-b",
        "choiceKey": "B",
        "text": "Proportionate measurement, field notes, monuments, testimony",
        "isCorrect": false
      },
      {
        "id": "or1-016-c",
        "choiceKey": "C",
        "text": "Testimony, field notes, monuments, proportionate measurement",
        "isCorrect": false
      },
      {
        "id": "or1-016-d",
        "choiceKey": "D",
        "text": "Field notes, testimony, monuments, proportionate measurement",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 6-11 to § 6-26, § 7-2 (Order of Evidence in Corner Restoration)",
      "steps": [
        "Original monuments > field notes > testimony > proportion.",
        "The order is: (1) original monuments (found or proven), (2) collateral evidence including field notes and plats, (3) testimony of credible witnesses, (4) proportionate measurement. Original evidence always prevails.",
        "Check: Original monuments > field notes > testimony > proportion."
      ],
      "trap": "A common miss is choosing “Proportionate measurement, field notes, monuments, testimony” or “Testimony, field notes, monuments, proportionate measurement” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Proportionate measurement, field notes, monuments, testimony” or “Testimony, field notes, monuments, proportionate measurement” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 6-11 to § 6-26, § 7-2 (Order of Evidence in Corner Restoration)"
  },
  {
    "id": "OR1-017",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "A \"lost corner\" under BLM Manual 2009 is one that cannot be identified by:",
    "explanation": "A lost corner has no remaining physical evidence of its original position and cannot be identified by any means short of rerunning the lines. If any acceptable evidence remains, the corner is \"obliterated,\" not \"lost.\"",
    "hint": "No physical evidence whatsoever.",
    "source": "2009 BLM Manual § 6-17, § 7-2 (Lost vs. Obliterated Corners)",
    "choices": [
      {
        "id": "or1-017-a",
        "choiceKey": "A",
        "text": "Any physical evidence of its original position",
        "isCorrect": true
      },
      {
        "id": "or1-017-b",
        "choiceKey": "B",
        "text": "Witness trees alone",
        "isCorrect": false
      },
      {
        "id": "or1-017-c",
        "choiceKey": "C",
        "text": "The original field notes",
        "isCorrect": false
      },
      {
        "id": "or1-017-d",
        "choiceKey": "D",
        "text": "Adjacent property owners",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 6-17, § 7-2 (Lost vs. Obliterated Corners)",
      "steps": [
        "No physical evidence whatsoever.",
        "A lost corner has no remaining physical evidence of its original position and cannot be identified by any means short of rerunning the lines. If any acceptable evidence remains, the corner is \"obliterated,\" not \"lost.\"",
        "Check: No physical evidence whatsoever."
      ],
      "trap": "A common miss is choosing “Witness trees alone” or “The original field notes” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Witness trees alone” or “The original field notes” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 6-17, § 7-2 (Lost vs. Obliterated Corners)",
    "lookupAuthorityId": "blm-lost"
  },
  {
    "id": "OR1-018",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "Single proportionate measurement is used to restore which type of lost corner?",
    "explanation": "Single proportionate measurement is used for corners on a line between two fixed points, such as quarter-section corners or closing corners on a range or township line.",
    "hint": "A corner on a single line between two known endpoints.",
    "source": "2009 BLM Manual § 7-16 (Single Proportionate Measurement)",
    "choices": [
      {
        "id": "or1-018-a",
        "choiceKey": "A",
        "text": "Corners on a line between two fixed points (e.g., quarter-section corners)",
        "isCorrect": true
      },
      {
        "id": "or1-018-b",
        "choiceKey": "B",
        "text": "Interior section corners controlled by four corners",
        "isCorrect": false
      },
      {
        "id": "or1-018-c",
        "choiceKey": "C",
        "text": "Township corners at the intersection of multiple lines",
        "isCorrect": false
      },
      {
        "id": "or1-018-d",
        "choiceKey": "D",
        "text": "All corners when original evidence is absent",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 7-16 (Single Proportionate Measurement)",
      "steps": [
        "A corner on a single line between two known endpoints.",
        "Single proportionate measurement is used for corners on a line between two fixed points, such as quarter-section corners or closing corners on a range or township line.",
        "Check: A corner on a single line between two known endpoints."
      ],
      "trap": "A common miss is choosing “Interior section corners controlled by four corners” or “Township corners at the intersection of multiple lines” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Interior section corners controlled by four corners” or “Township corners at the intersection of multiple lines” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 7-16 (Single Proportionate Measurement)",
    "lookupAuthorityId": "blm-single"
  },
  {
    "id": "OR1-019",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "Double proportionate measurement is used to restore which type of corner?",
    "explanation": "Double proportionate measurement is used for interior section corners that are on lines running in both N-S and E-W directions. It requires controlling corners in all four cardinal directions.",
    "hint": "Corners at the intersection of two lines.",
    "source": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)",
    "choices": [
      {
        "id": "or1-019-a",
        "choiceKey": "A",
        "text": "Interior corners controlled by corners in all four directions",
        "isCorrect": true
      },
      {
        "id": "or1-019-b",
        "choiceKey": "B",
        "text": "Corner between two fixed points on a single line",
        "isCorrect": false
      },
      {
        "id": "or1-019-c",
        "choiceKey": "C",
        "text": "Any lost corner near water",
        "isCorrect": false
      },
      {
        "id": "or1-019-d",
        "choiceKey": "D",
        "text": "Township corners at state boundaries",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)",
      "steps": [
        "Corners at the intersection of two lines.",
        "Double proportionate measurement is used for interior section corners that are on lines running in both N-S and E-W directions. It requires controlling corners in all four cardinal directions.",
        "Check: Corners at the intersection of two lines."
      ],
      "trap": "A common miss is choosing “Corner between two fixed points on a single line” or “Any lost corner near water” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Corner between two fixed points on a single line” or “Any lost corner near water” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 7-8 to § 7-14 (Double Proportionate Measurement)",
    "lookupAuthorityId": "blm-double"
  },
  {
    "id": "OR1-020",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 2,
    "type": "single",
    "prompt": "The aliquot part description \"NE¼ of Section 14\" contains approximately how many acres?",
    "explanation": "A standard section is 640 acres. The NE¼ is 1/4 of that = 160 acres.",
    "hint": "640 ÷ 4 = ?",
    "source": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
    "choices": [
      {
        "id": "or1-020-a",
        "choiceKey": "A",
        "text": "160 acres",
        "isCorrect": true
      },
      {
        "id": "or1-020-b",
        "choiceKey": "B",
        "text": "80 acres",
        "isCorrect": false
      },
      {
        "id": "or1-020-c",
        "choiceKey": "C",
        "text": "320 acres",
        "isCorrect": false
      },
      {
        "id": "or1-020-d",
        "choiceKey": "D",
        "text": "640 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
      "steps": [
        "640 ÷ 4 = ?",
        "A standard section is 640 acres. The NE¼ is 1/4 of that = 160 acres.",
        "Check: 640 ÷ 4 = ?."
      ],
      "trap": "A common miss is choosing “80 acres” or “320 acres” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “80 acres” or “320 acres” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)"
  },
  {
    "id": "OR1-021",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 2,
    "type": "single",
    "prompt": "A half-section corner lies on which line?",
    "explanation": "A half-section corner (also called a quarter-section corner or \"QQ\" corner) lies on the line running between opposite quarter-section corners, dividing the section into north and south halves (or east and west halves).",
    "hint": "Divides the section in half.",
    "source": "2009 BLM Manual § 3-114 (Quarter-Section Corners & Section Subdivision)",
    "choices": [
      {
        "id": "or1-021-a",
        "choiceKey": "A",
        "text": "The midline dividing the section into halves",
        "isCorrect": true
      },
      {
        "id": "or1-021-b",
        "choiceKey": "B",
        "text": "The township exterior boundary",
        "isCorrect": false
      },
      {
        "id": "or1-021-c",
        "choiceKey": "C",
        "text": "The range line",
        "isCorrect": false
      },
      {
        "id": "or1-021-d",
        "choiceKey": "D",
        "text": "A correction line",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-114 (Quarter-Section Corners & Section Subdivision)",
      "steps": [
        "Divides the section in half.",
        "A half-section corner (also called a quarter-section corner or \"QQ\" corner) lies on the line running between opposite quarter-section corners, dividing the section into north and south halves (or east and west halves).",
        "Check: Divides the section in half."
      ],
      "trap": "A common miss is choosing “The township exterior boundary” or “The range line” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The township exterior boundary” or “The range line” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Quarter-Section Corners & Section Subdivision)"
  },
  {
    "id": "OR1-022",
    "examIds": [
      "or"
    ],
    "topicId": "or1",
    "syllabusItem": "or1",
    "difficulty": 3,
    "type": "single",
    "prompt": "Oregon Donation Land Claims were often surveyed with which numbering system?",
    "explanation": "DLCs were assigned notification numbers (e.g., \"DLC No. 41\") and were surveyed with arbitrary reference points separate from the PLSS township-range system. They are referenced by claimant name, county, and notification number.",
    "hint": "Separate numbering from PLSS.",
    "source": "Donation Land Claim Act of 1850 (9 Stat. 496); BLM Oregon/Washington DLC Survey Records",
    "choices": [
      {
        "id": "or1-022-a",
        "choiceKey": "A",
        "text": "Notification numbers (e.g., DLC No. 41, claimant name, county)",
        "isCorrect": true
      },
      {
        "id": "or1-022-b",
        "choiceKey": "B",
        "text": "Section-township-range designations only",
        "isCorrect": false
      },
      {
        "id": "or1-022-c",
        "choiceKey": "C",
        "text": "Sequential parcel numbers by county",
        "isCorrect": false
      },
      {
        "id": "or1-022-d",
        "choiceKey": "D",
        "text": "State lot numbers",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Donation Land Claim Act of 1850 (9 Stat. 496); BLM Oregon/Washington DLC Survey Records",
      "steps": [
        "Separate numbering from PLSS.",
        "DLCs were assigned notification numbers (e.g., \"DLC No. 41\") and were surveyed with arbitrary reference points separate from the PLSS township-range system. They are referenced by claimant name, county, and notification number.",
        "Check: Separate numbering from PLSS."
      ],
      "trap": "A common miss is choosing “Section-township-range designations only” or “Sequential parcel numbers by county” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Section-township-range designations only” or “Sequential parcel numbers by county” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Donation Land Claim Act of 1850 (9 Stat. 496); BLM Oregon/Washington DLC Survey Records"
  },
  {
    "id": "OR2-028",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 672.025, who is required to be a registered Professional Land Surveyor in Oregon?",
    "explanation": "ORS 672.025(1) provides that no person shall practice land surveying in this state unless the person is registered and has a valid certificate to practice land surveying. ORS 672.060 lists activities that do not require registration.",
    "hint": "Registration is required to practice land surveying unless a statutory exemption applies.",
    "source": "ORS 672.025 (Land Surveying Registration Requirement)",
    "choices": [
      {
        "id": "or2-028-a",
        "choiceKey": "A",
        "text": "Anyone who practices land surveying in Oregon, unless a statutory exemption applies",
        "isCorrect": true
      },
      {
        "id": "or2-028-b",
        "choiceKey": "B",
        "text": "Only county surveyors",
        "isCorrect": false
      },
      {
        "id": "or2-028-c",
        "choiceKey": "C",
        "text": "Only those who prepare plats",
        "isCorrect": false
      },
      {
        "id": "or2-028-d",
        "choiceKey": "D",
        "text": "Engineers who perform incidental surveys",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672.025 (Land Surveying Registration Requirement)",
      "steps": [
        "Registration is required to practice land surveying unless a statutory exemption applies.",
        "ORS 672.025(1) prohibits practicing land surveying in Oregon unless the person is registered and holds a valid certificate. ORS 672.060 lists exemptions.",
        "Check: Registration is required to practice land surveying unless a statutory exemption applies."
      ],
      "trap": "A common miss is choosing “Only county surveyors” or “Only those who prepare plats” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only county surveyors” or “Only those who prepare plats” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 672.025 (Land Surveying Registration Requirement)",
    "lookupAuthorityId": "ors-672"
  },
  {
    "id": "OR2-029",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "ORS 209.250 requires a professional land surveyor to file a survey map when the surveyor:",
    "explanation": "ORS 209.250 requires a PLS who establishes or reestablishes a boundary monument to submit a permanent map of the survey to the county surveyor. Public land survey corner work must also comply with ORS 209.070, 209.130, and 209.200.",
    "hint": "Setting or restoring public land corners.",
    "source": "ORS 209.250(1)",
    "citation": "ORS 209.250(1)",
    "choices": [
      {
        "id": "or2-029-a",
        "choiceKey": "A",
        "text": "Establishes or reestablishes a boundary monument",
        "isCorrect": true
      },
      {
        "id": "or2-029-b",
        "choiceKey": "B",
        "text": "Prepares any plat for recording",
        "isCorrect": false
      },
      {
        "id": "or2-029-c",
        "choiceKey": "C",
        "text": "Performs construction staking only",
        "isCorrect": false
      },
      {
        "id": "or2-029-d",
        "choiceKey": "D",
        "text": "Completes a topographic survey with no monuments",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250(1)",
      "steps": [
        "Setting or restoring public land corners.",
        "ORS 209.250 requires a PLS who establishes or reestablishes a boundary monument to submit a permanent map of the survey to the county surveyor. Public land survey corner work must also comply with ORS 209.070, 209.130, and 209.200.",
        "Check: Setting or restoring public land corners."
      ],
      "trap": "A common miss is choosing “Prepares any plat for recording” or “Performs construction staking only” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Prepares any plat for recording” or “Performs construction staking only” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR2-030",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 209.250, how many days after establishing or reestablishing a boundary monument must the surveyor submit the permanent map?",
    "explanation": "ORS 209.250(1) requires the permanent map to be submitted within 45 days. OAR 820-030-0060 starts that clock when the first monument is set.",
    "hint": "Less than two months.",
    "source": "ORS 209.250(1)",
    "citation": "ORS 209.250(1)",
    "choices": [
      {
        "id": "or2-030-a",
        "choiceKey": "A",
        "text": "45 days",
        "isCorrect": true
      },
      {
        "id": "or2-030-b",
        "choiceKey": "B",
        "text": "30 days",
        "isCorrect": false
      },
      {
        "id": "or2-030-c",
        "choiceKey": "C",
        "text": "60 days",
        "isCorrect": false
      },
      {
        "id": "or2-030-d",
        "choiceKey": "D",
        "text": "90 days",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250(1)",
      "steps": [
        "Less than two months.",
        "ORS 209.250(1) requires the permanent map to be submitted within 45 days. OAR 820-030-0060 starts that clock when the first monument is set.",
        "Check: Less than two months."
      ],
      "trap": "A common miss is choosing “30 days” or “60 days” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “30 days” or “60 days” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR2-031",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Under ORS 92.010, partitioning land means dividing land to create:",
    "explanation": "ORS 92.010 defines partitioning land as dividing land to create not more than three parcels within a calendar year. Subdividing land creates four or more lots within a calendar year.",
    "hint": "Two to three parcels.",
    "source": "ORS 92.010(9)",
    "citation": "ORS 92.010(9)",
    "choices": [
      {
        "id": "or2-031-a",
        "choiceKey": "A",
        "text": "Not more than three parcels within a calendar year",
        "isCorrect": true
      },
      {
        "id": "or2-031-b",
        "choiceKey": "B",
        "text": "Four or more parcels",
        "isCorrect": false
      },
      {
        "id": "or2-031-c",
        "choiceKey": "C",
        "text": "Any number of parcels over 5 acres each",
        "isCorrect": false
      },
      {
        "id": "or2-031-d",
        "choiceKey": "D",
        "text": "Five or fewer parcels along a public road",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.010(9)",
      "steps": [
        "Two to three parcels.",
        "ORS 92.010 defines partitioning land as dividing land to create not more than three parcels within a calendar year. Subdividing land creates four or more lots within a calendar year.",
        "Check: Two to three parcels."
      ],
      "trap": "A common miss is choosing “Four or more parcels” or “Any number of parcels over 5 acres each” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Four or more parcels” or “Any number of parcels over 5 acres each” — those choices answer a nearby idea, not the question that was asked.",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR2-032",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Under ORS 92.044, a subdivision plat in Oregon must be submitted to which party before recording?",
    "explanation": "Under ORS 92, a subdivision plat must be approved by the governing body (city or county planning authority) and filed with the county clerk/assessor after the surveyor certifies it.",
    "hint": "City or county governing body first.",
    "source": "ORS 92.044 (Subdivision & Partition Plat Approval)",
    "choices": [
      {
        "id": "or2-032-a",
        "choiceKey": "A",
        "text": "The city or county governing body for approval",
        "isCorrect": true
      },
      {
        "id": "or2-032-b",
        "choiceKey": "B",
        "text": "The Oregon State Board of Examiners directly",
        "isCorrect": false
      },
      {
        "id": "or2-032-c",
        "choiceKey": "C",
        "text": "The Oregon Department of Transportation",
        "isCorrect": false
      },
      {
        "id": "or2-032-d",
        "choiceKey": "D",
        "text": "The BLM district office",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.044 (Subdivision & Partition Plat Approval)",
      "steps": [
        "City or county governing body first.",
        "Under ORS 92, a subdivision plat must be approved by the governing body (city or county planning authority) and filed with the county clerk/assessor after the surveyor certifies it.",
        "Check: City or county governing body first."
      ],
      "trap": "A common miss is choosing “The Oregon State Board of Examiners directly” or “The Oregon Department of Transportation” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The Oregon State Board of Examiners directly” or “The Oregon Department of Transportation” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 92.044 (Subdivision & Partition Plat Approval)",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR2-033",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "OAR 820-025-0015 requires that a Professional Land Surveyor sign and seal:",
    "explanation": "OAR 820-025-0015 requires every final document identified in ORS 672.025(2) to bear the seal and signature of the registrant under whose supervision and control it was prepared. A document submitted to a client, customer, public entity, or any other person is a final document unless it is clearly marked as not final. OAR 820-025-0005 specifies the official seal.",
    "hint": "The rule covers final work product, including documents delivered to a client, unless they are clearly marked otherwise.",
    "source": "OAR 820-025-0015; OAR 820-025-0005 (Signing & Sealing Survey Documents)",
    "choices": [
      {
        "id": "or2-033-a",
        "choiceKey": "A",
        "text": "Every final document prepared under their supervision and control",
        "isCorrect": true
      },
      {
        "id": "or2-033-b",
        "choiceKey": "B",
        "text": "Only final plats submitted for recording",
        "isCorrect": false
      },
      {
        "id": "or2-033-c",
        "choiceKey": "C",
        "text": "Only corner records",
        "isCorrect": false
      },
      {
        "id": "or2-033-d",
        "choiceKey": "D",
        "text": "Documents over 5 pages only",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OAR 820-025-0015; OAR 820-025-0005 (Signing & Sealing Survey Documents)",
      "steps": [
        "Identify which documents the rule treats as final.",
        "OAR 820-025-0015 requires final documents to bear the seal and signature of the registrant who supervised and controlled the work. Documents delivered to a client or public entity are final unless clearly marked otherwise. OAR 820-025-0005 specifies the official seal.",
        "Check: Every final document prepared under their supervision and control."
      ],
      "trap": "A common miss is choosing “Only final plats submitted for recording” or “Only corner records” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only final plats submitted for recording” or “Only corner records” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "OAR 820-025-0015; OAR 820-025-0005 (Signing & Sealing Survey Documents)",
    "lookupAuthorityId": "oar-820"
  },
  {
    "id": "OR2-034",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 672.200, the Oregon State Board of Examiners for Engineering and Land Surveying (OSBEELS) may suspend or revoke a surveyor’s certificate for:",
    "explanation": "ORS 672.200 lets OSBEELS suspend, revoke, or refuse a certificate, or reprimand a registrant, for violating ORS 672.045, for gross negligence, negligence, or incompetence in the practice, for specified criminal convictions, for failing to comply with a final board order, or for violating a board rule of professional conduct. ORS 672.060 is the separate list of activities that do not require registration.",
    "hint": "Open the disciplinary-grounds statute and look for negligence or incompetence in the practice.",
    "source": "ORS 672.200 (OSBEELS Disciplinary Authority)",
    "choices": [
      {
        "id": "or2-034-a",
        "choiceKey": "A",
        "text": "Gross negligence, negligence, or incompetence in the practice",
        "isCorrect": true
      },
      {
        "id": "or2-034-b",
        "choiceKey": "B",
        "text": "Late CE credit submission only",
        "isCorrect": false
      },
      {
        "id": "or2-034-c",
        "choiceKey": "C",
        "text": "Any minor surveying error",
        "isCorrect": false
      },
      {
        "id": "or2-034-d",
        "choiceKey": "D",
        "text": "Working in a county where not pre-approved",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672.200 (OSBEELS Disciplinary Authority)",
      "steps": [
        "Open ORS 672.200, the disciplinary-grounds statute.",
        "ORS 672.200 lists gross negligence, negligence, or incompetence in the practice of land surveying among the grounds for suspension or revocation. ORS 672.060 lists activities that do not require registration.",
        "Check: Gross negligence, negligence, or incompetence in the practice."
      ],
      "trap": "A common miss is choosing “Late CE credit submission only” or “Any minor surveying error” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Late CE credit submission only” or “Any minor surveying error” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 672.200 (OSBEELS Disciplinary Authority)",
    "lookupAuthorityId": "ors-672"
  },
  {
    "id": "OR2-035",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "ORS 209.070 establishes the primary duty of the County Surveyor as:",
    "explanation": "ORS 209.070 requires the county surveyor to keep a record of surveys, including surveys received under ORS 209.250, and to establish or reestablish and maintain public land survey corners. ORS 209.250 is the separate filing duty of a registered land surveyor who establishes or reestablishes a boundary monument.",
    "hint": "Perpetuate corners and maintain records.",
    "source": "ORS 209.070",
    "choices": [
      {
        "id": "or2-035-a",
        "choiceKey": "A",
        "text": "Perpetuate public land survey corners and maintain county survey records",
        "isCorrect": true
      },
      {
        "id": "or2-035-b",
        "choiceKey": "B",
        "text": "Approve all private surveys before filing",
        "isCorrect": false
      },
      {
        "id": "or2-035-c",
        "choiceKey": "C",
        "text": "Issue building permits for new construction",
        "isCorrect": false
      },
      {
        "id": "or2-035-d",
        "choiceKey": "D",
        "text": "License all surveyors working in the county",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.070",
      "steps": [
        "Perpetuate corners and maintain records.",
        "ORS 209.070 requires the county surveyor to keep a record of surveys, including surveys received under ORS 209.250, and to establish or reestablish and maintain public land survey corners. ORS 209.250 is the separate filing duty of a registered land surveyor who establishes or reestablishes a boundary monument.",
        "Check: Perpetuate corners and maintain records."
      ],
      "trap": "A common miss is choosing “Approve all private surveys before filing” or “Issue building permits for new construction” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Approve all private surveys before filing” or “Issue building permits for new construction” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 209.070",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR2-036",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 105.162, which type of boundary is established by acquiescence between neighbors?",
    "explanation": "Boundary by acquiescence is recognized in Oregon case law when adjoining owners mutually treat a line as the boundary over time. It is distinct from statutory adverse possession under ORS 105.620.",
    "hint": "Mutual recognition without formal agreement.",
    "source": "Oregon Common Law (Boundary by Acquiescence); ORS 105.705",
    "citation": "Oregon Common Law (Boundary by Acquiescence); ORS 105.705",
    "choices": [
      {
        "id": "or2-036-a",
        "choiceKey": "A",
        "text": "A boundary established by mutual recognition and treatment over time",
        "isCorrect": true
      },
      {
        "id": "or2-036-b",
        "choiceKey": "B",
        "text": "A boundary fixed only by court order",
        "isCorrect": false
      },
      {
        "id": "or2-036-c",
        "choiceKey": "C",
        "text": "A boundary determined by GPS alone",
        "isCorrect": false
      },
      {
        "id": "or2-036-d",
        "choiceKey": "D",
        "text": "A boundary set by county assessor records",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Oregon Common Law (Boundary by Acquiescence); ORS 105.705",
      "steps": [
        "Mutual recognition without formal agreement.",
        "Boundary by acquiescence is recognized in Oregon case law when adjoining owners mutually treat a line as the boundary over time. It is distinct from statutory adverse possession under ORS 105.620.",
        "Check: Mutual recognition without formal agreement."
      ],
      "trap": "A common miss is choosing “A boundary fixed only by court order” or “A boundary determined by GPS alone” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A boundary fixed only by court order” or “A boundary determined by GPS alone” — those choices answer a nearby idea, not the question that was asked."
  },
  {
    "id": "OR2-037",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "ORS 672.005 defines the practice of land surveying to include all of the following EXCEPT:",
    "explanation": "ORS 672.005(2) defines the practice of land surveying to include boundary location, plats, and locating alignments for fixed works. Engineering design of structures is the practice of engineering under ORS 672.005(1), not land surveying.",
    "hint": "Engineering design is excluded from the land surveying definition.",
    "source": "ORS 672.005 (Definition of Practice of Land Surveying)",
    "choices": [
      {
        "id": "or2-037-a",
        "choiceKey": "A",
        "text": "Engineering design of structures on surveyed land",
        "isCorrect": true
      },
      {
        "id": "or2-037-b",
        "choiceKey": "B",
        "text": "Determining boundaries of real property",
        "isCorrect": false
      },
      {
        "id": "or2-037-c",
        "choiceKey": "C",
        "text": "Preparing plats for recording",
        "isCorrect": false
      },
      {
        "id": "or2-037-d",
        "choiceKey": "D",
        "text": "Describing parcels of land",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672.005 (Definition of Practice of Land Surveying)",
      "steps": [
        "Engineering design is excluded from the land surveying definition.",
        "ORS 672.005(2) defines the practice of land surveying. Engineering design of structures is the practice of engineering under ORS 672.005(1), not land surveying.",
        "Check: Engineering design is excluded from the land surveying definition."
      ],
      "trap": "A common miss is choosing “Determining boundaries of real property” or “Preparing plats for recording” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Determining boundaries of real property” or “Preparing plats for recording” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 672.005 (Definition of Practice of Land Surveying)",
    "lookupAuthorityId": "ors-672"
  },
  {
    "id": "OR2-038",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Under OAR 820, how many continuing education hours must an Oregon PLS complete per renewal cycle?",
    "explanation": "Oregon PLSs must complete 30 PDH (Professional Development Hours) per two-year renewal cycle under OAR 820.",
    "hint": "30 hours every two years.",
    "source": "OAR 820-010-0635 (OSBEELS Continuing Professional Development — 30 PDH)",
    "choices": [
      {
        "id": "or2-038-a",
        "choiceKey": "A",
        "text": "30 PDH per two-year renewal cycle",
        "isCorrect": true
      },
      {
        "id": "or2-038-b",
        "choiceKey": "B",
        "text": "15 PDH per year",
        "isCorrect": false
      },
      {
        "id": "or2-038-c",
        "choiceKey": "C",
        "text": "20 PDH per two-year cycle",
        "isCorrect": false
      },
      {
        "id": "or2-038-d",
        "choiceKey": "D",
        "text": "40 PDH per two-year cycle",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OAR 820-010-0635 (OSBEELS Continuing Professional Development — 30 PDH)",
      "steps": [
        "30 hours every two years.",
        "Oregon PLSs must complete 30 PDH (Professional Development Hours) per two-year renewal cycle under OAR 820.",
        "Check: 30 hours every two years."
      ],
      "trap": "A common miss is choosing “15 PDH per year” or “20 PDH per two-year cycle” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “15 PDH per year” or “20 PDH per two-year cycle” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "OAR 820-010-0635 (OSBEELS Continuing Professional Development — 30 PDH)",
    "lookupAuthorityId": "oar-820"
  },
  {
    "id": "OR2-039",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "ORS 92.060 requires that a subdivision plat include which minimum items?",
    "explanation": "ORS 92.060 requires that a recorded subdivision plat include: the surveyor's certificate, dedication of public rights-of-way, bearing and distance of all boundaries, and approval signatures from the governing body.",
    "hint": "Surveyor cert + dedication + boundaries + approvals.",
    "source": "ORS 92.060; ORS 92.050–92.080 (Subdivision Plat Requirements)",
    "choices": [
      {
        "id": "or2-039-a",
        "choiceKey": "A",
        "text": "Surveyor's certificate, dedications, boundary bearings/distances, and governing body signatures",
        "isCorrect": true
      },
      {
        "id": "or2-039-b",
        "choiceKey": "B",
        "text": "Only the surveyor seal and parcel areas",
        "isCorrect": false
      },
      {
        "id": "or2-039-c",
        "choiceKey": "C",
        "text": "Topographic contours and building footprints",
        "isCorrect": false
      },
      {
        "id": "or2-039-d",
        "choiceKey": "D",
        "text": "Flood zone designations only",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.060; ORS 92.050–92.080 (Subdivision Plat Requirements)",
      "steps": [
        "Surveyor cert + dedication + boundaries + approvals.",
        "ORS 92.060 requires that a recorded subdivision plat include: the surveyor's certificate, dedication of public rights-of-way, bearing and distance of all boundaries, and approval signatures from the governing body.",
        "Check: Surveyor cert + dedication + boundaries + approvals."
      ],
      "trap": "A common miss is choosing “Only the surveyor seal and parcel areas” or “Topographic contours and building footprints” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only the surveyor seal and parcel areas” or “Topographic contours and building footprints” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 92.060; ORS 92.050–92.080 (Subdivision Plat Requirements)",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR2-040",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under Oregon law, who has authority to resolve disputed boundaries between adjacent landowners when no court order exists?",
    "explanation": "In Oregon, only a court of competent jurisdiction (circuit court) can legally resolve a disputed boundary. Surveyors establish the best evidence of the boundary but cannot adjudicate title disputes.",
    "hint": "Courts resolve disputes; surveyors provide evidence.",
    "source": "ORS 105.705 (Judicial Action to Establish Boundary Lines)",
    "choices": [
      {
        "id": "or2-040-a",
        "choiceKey": "A",
        "text": "A court of competent jurisdiction",
        "isCorrect": true
      },
      {
        "id": "or2-040-b",
        "choiceKey": "B",
        "text": "The County Surveyor",
        "isCorrect": false
      },
      {
        "id": "or2-040-c",
        "choiceKey": "C",
        "text": "The Oregon Board of Examiners",
        "isCorrect": false
      },
      {
        "id": "or2-040-d",
        "choiceKey": "D",
        "text": "Any licensed PLS by written agreement",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.705 (Judicial Action to Establish Boundary Lines)",
      "steps": [
        "Courts resolve disputes; surveyors provide evidence.",
        "In Oregon, only a court of competent jurisdiction (circuit court) can legally resolve a disputed boundary. Surveyors establish the best evidence of the boundary but cannot adjudicate title disputes.",
        "Check: Courts resolve disputes; surveyors provide evidence."
      ],
      "trap": "A common miss is choosing “The County Surveyor” or “The Oregon Board of Examiners” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The County Surveyor” or “The Oregon Board of Examiners” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 105.705 (Judicial Action to Establish Boundary Lines)",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR2-041",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "ORS 105.620 sets the minimum period of continuous, open, notorious, and hostile possession required for adverse possession in Oregon at:",
    "explanation": "ORS 105.620 requires 10 years of continuous, open, notorious, exclusive, and hostile possession to establish a claim of adverse possession in Oregon.",
    "hint": "10 years is Oregon's adverse possession period.",
    "source": "ORS 105.620(1) (Adverse Possession 10-Year Period)",
    "choices": [
      {
        "id": "or2-041-a",
        "choiceKey": "A",
        "text": "10 years",
        "isCorrect": true
      },
      {
        "id": "or2-041-b",
        "choiceKey": "B",
        "text": "5 years",
        "isCorrect": false
      },
      {
        "id": "or2-041-c",
        "choiceKey": "C",
        "text": "20 years",
        "isCorrect": false
      },
      {
        "id": "or2-041-d",
        "choiceKey": "D",
        "text": "7 years",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1) (Adverse Possession 10-Year Period)",
      "steps": [
        "10 years is Oregon's adverse possession period.",
        "ORS 105.620 requires 10 years of continuous, open, notorious, exclusive, and hostile possession to establish a claim of adverse possession in Oregon.",
        "Check: 10 years is Oregon's adverse possession period."
      ],
      "trap": "A common miss is choosing “5 years” or “20 years” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “5 years” or “20 years” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 105.620(1) (Adverse Possession 10-Year Period)",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR2-042",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "ORS 92.090 establishes that streets and roads shown on a recorded subdivision plat are:",
    "explanation": "Under ORS 92.090, dedication of streets shown on a recorded plat constitutes an offer of dedication to the public. Acceptance by the governing body is required to complete the dedication.",
    "hint": "Offer of dedication; acceptance is still required.",
    "source": "ORS 92.090 (Plat Dedication of Streets & Roads)",
    "choices": [
      {
        "id": "or2-042-a",
        "choiceKey": "A",
        "text": "An offer of dedication to the public, requiring governing body acceptance",
        "isCorrect": true
      },
      {
        "id": "or2-042-b",
        "choiceKey": "B",
        "text": "Automatically public right-of-way upon recording",
        "isCorrect": false
      },
      {
        "id": "or2-042-c",
        "choiceKey": "C",
        "text": "Private roads unless separately deeded",
        "isCorrect": false
      },
      {
        "id": "or2-042-d",
        "choiceKey": "D",
        "text": "County maintenance easements only",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 92.090 (Plat Dedication of Streets & Roads)",
      "steps": [
        "Offer of dedication; acceptance is still required.",
        "Under ORS 92.090, dedication of streets shown on a recorded plat constitutes an offer of dedication to the public. Acceptance by the governing body is required to complete the dedication.",
        "Check: Offer of dedication; acceptance is still required."
      ],
      "trap": "A common miss is choosing “Automatically public right-of-way upon recording” or “Private roads unless separately deeded” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Automatically public right-of-way upon recording” or “Private roads unless separately deeded” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 92.090 (Plat Dedication of Streets & Roads)",
    "lookupAuthorityId": "ors-92"
  },
  {
    "id": "OR2-043",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 2,
    "type": "single",
    "prompt": "Under OAR 820-010-2020, an applicant with an ABET-accredited bachelor’s degree in land surveying or geomatics needs how many years of qualifying experience for Oregon PLS registration?",
    "explanation": "OAR 820-010-2020(1)(a) qualifies an applicant who has an ABET-accredited four-year baccalaureate degree in land surveying or geomatics and three years of qualifying experience. Other education paths require more experience, up to nine years with experience only. ORS 672.126 states the statutory minimums, and ORS 672.126(6) lets the Board add requirements by rule.",
    "hint": "The Board’s education-and-experience table is shorter for an ABET surveying degree than for experience alone.",
    "source": "OAR 820-010-2020; ORS 672.126 (PLS Experience Requirements)",
    "choices": [
      {
        "id": "or2-043-a",
        "choiceKey": "A",
        "text": "3 years",
        "isCorrect": true
      },
      {
        "id": "or2-043-b",
        "choiceKey": "B",
        "text": "2 years",
        "isCorrect": false
      },
      {
        "id": "or2-043-c",
        "choiceKey": "C",
        "text": "6 years",
        "isCorrect": false
      },
      {
        "id": "or2-043-d",
        "choiceKey": "D",
        "text": "8 years",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "OAR 820-010-2020; ORS 672.126 (PLS Experience Requirements)",
      "steps": [
        "3 years with that ABET surveying degree.",
        "OAR 820-010-2020(1)(a) requires three years of qualifying experience with an ABET-accredited bachelor’s degree in land surveying or geomatics.",
        "Check: 3 years with that ABET surveying degree."
      ],
      "trap": "A common miss is choosing “2 years” or “6 years” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “2 years” or “6 years” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "OAR 820-010-2020; ORS 672.126 (PLS Experience Requirements)",
    "lookupAuthorityId": "oar-820"
  },
  {
    "id": "OR2-044",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Which ORS chapter governs the duties and powers of the Oregon State Board of Examiners for Engineering and Land Surveying?",
    "explanation": "ORS Chapter 672 governs the licensure of engineers and land surveyors in Oregon, including the powers and duties of OSBEELS.",
    "hint": "Chapter 672.",
    "source": "ORS 672 (ORS 672.240, 672.255, 672.300 — OSBEELS Powers & Duties)",
    "choices": [
      {
        "id": "or2-044-a",
        "choiceKey": "A",
        "text": "ORS Chapter 672",
        "isCorrect": true
      },
      {
        "id": "or2-044-b",
        "choiceKey": "B",
        "text": "ORS Chapter 92",
        "isCorrect": false
      },
      {
        "id": "or2-044-c",
        "choiceKey": "C",
        "text": "ORS Chapter 209",
        "isCorrect": false
      },
      {
        "id": "or2-044-d",
        "choiceKey": "D",
        "text": "ORS Chapter 105",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 672 (ORS 672.240, 672.255, 672.300 — OSBEELS Powers & Duties)",
      "steps": [
        "Chapter 672.",
        "ORS Chapter 672 governs the licensure of engineers and land surveyors in Oregon, including the powers and duties of OSBEELS.",
        "Check: Chapter 672."
      ],
      "trap": "A common miss is choosing “ORS Chapter 92” or “ORS Chapter 209” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS Chapter 92” or “ORS Chapter 209” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 672 (ORS 672.240, 672.255, 672.300 — OSBEELS Powers & Duties)",
    "lookupAuthorityId": "ors-672"
  },
  {
    "id": "OR2-045",
    "examIds": [
      "or"
    ],
    "topicId": "or2",
    "syllabusItem": "or2",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 209.250(9), a record of changes to a public land survey corner submitted to the County Surveyor must include:",
    "explanation": "ORS 209.250(9) requires a registered professional land surveyor who finds or makes changes in a public land survey corner or its accessories to submit a record of those changes within 45 days. The record must include the surveyor’s seal and original signature, business name and address, and be on the form required by the county surveyor. ORS 209.130 separately requires durable monuments and described references with bearings and distances.",
    "hint": "Seal, signature, business name and address, and the county surveyor’s required form.",
    "source": "ORS 209.250(9); ORS 209.130 (Corner Records & Filing)",
    "choices": [
      {
        "id": "or2-045-a",
        "choiceKey": "A",
        "text": "The surveyor’s seal and signature, business name and address, on the county surveyor’s required form",
        "isCorrect": true
      },
      {
        "id": "or2-045-b",
        "choiceKey": "B",
        "text": "Only the GPS coordinates and date",
        "isCorrect": false
      },
      {
        "id": "or2-045-c",
        "choiceKey": "C",
        "text": "A full boundary survey plat",
        "isCorrect": false
      },
      {
        "id": "or2-045-d",
        "choiceKey": "D",
        "text": "Permission from the County Assessor",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 209.250(9); ORS 209.130 (Corner Records & Filing)",
      "steps": [
        "Seal, signature, business name and address, and the county surveyor’s required form.",
        "ORS 209.250(9) requires a record of changes found or made to a public land survey corner or its accessories, submitted within 45 days, with the surveyor’s seal and original signature, business name and address, on the form required by the county surveyor.",
        "Check: Seal, signature, business name and address, and the county surveyor’s required form."
      ],
      "trap": "A common miss is choosing “Only the GPS coordinates and date” or “A full boundary survey plat” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only the GPS coordinates and date” or “A full boundary survey plat” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 209.250(9); ORS 209.130 (Corner Records & Filing)",
    "lookupAuthorityId": "ors-209"
  },
  {
    "id": "OR3-011",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "In a metes and bounds legal description, \"metes\" refers to:",
    "explanation": "In metes and bounds, \"metes\" refers to the measurements (bearing and distance) of each line. \"Bounds\" refers to the boundaries or monuments.",
    "hint": "Measurements vs. monuments.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Terminology)",
    "choices": [
      {
        "id": "or3-011-a",
        "choiceKey": "A",
        "text": "Measurements — the bearing and distance of each line",
        "isCorrect": true
      },
      {
        "id": "or3-011-b",
        "choiceKey": "B",
        "text": "The monuments marking boundaries",
        "isCorrect": false
      },
      {
        "id": "or3-011-c",
        "choiceKey": "C",
        "text": "Area calculations",
        "isCorrect": false
      },
      {
        "id": "or3-011-d",
        "choiceKey": "D",
        "text": "The legal reference to the recorded plat",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Terminology)",
      "steps": [
        "Measurements vs. monuments.",
        "In metes and bounds, \"metes\" refers to the measurements (bearing and distance) of each line. \"Bounds\" refers to the boundaries or monuments.",
        "Check: Measurements vs. monuments."
      ],
      "trap": "A common miss is choosing “The monuments marking boundaries” or “Area calculations” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The monuments marking boundaries” or “Area calculations” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Metes & Bounds Terminology)"
  },
  {
    "id": "OR3-012",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "A legal description that begins \"commencing at the NW corner of Section 14\" and then states \"thence N 88°30'E, 330 feet to the True Point of Beginning\" uses what type of language?",
    "explanation": "This uses a Point of Commencement (POC) to locate the True Point of Beginning (TPOB). The POC is a known reference point; the description then defines the course to the TPOB where the actual parcel boundary begins.",
    "hint": "POC is a starting reference; TPOB is where the boundary begins.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Point of Commencement & True POB)",
    "choices": [
      {
        "id": "or3-012-a",
        "choiceKey": "A",
        "text": "A Point of Commencement leading to the True Point of Beginning",
        "isCorrect": true
      },
      {
        "id": "or3-012-b",
        "choiceKey": "B",
        "text": "A bearing and distance description starting from a GLO corner",
        "isCorrect": false
      },
      {
        "id": "or3-012-c",
        "choiceKey": "C",
        "text": "An aliquot part description",
        "isCorrect": false
      },
      {
        "id": "or3-012-d",
        "choiceKey": "D",
        "text": "A DLC reference description",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Point of Commencement & True POB)",
      "steps": [
        "POC is a starting reference; TPOB is where the boundary begins.",
        "This uses a Point of Commencement (POC) to locate the True Point of Beginning (TPOB). The POC is a known reference point; the description then defines the course to the TPOB where the actual parcel boundary begins.",
        "Check: POC is a starting reference; TPOB is where the boundary begins."
      ],
      "trap": "A common miss is choosing “A bearing and distance description starting from a GLO corner” or “An aliquot part description” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A bearing and distance description starting from a GLO corner” or “An aliquot part description” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Point of Commencement & True POB)"
  },
  {
    "id": "OR3-013",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "fill",
    "prompt": "A parcel description with 4 courses must return to the Point of Beginning to be considered ___________. This is verified by computing the departure and latitude sums.",
    "explanation": "A closed legal description must have a mathematical closure — the sum of departures (E-W components) and latitudes (N-S components) must equal zero. This confirms the description closes on itself.",
    "hint": "The description must close back to its starting point.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Mathematical Closure); Ghilani & Wolf (15th ed., Ch. 10)",
    "choices": [
      {
        "id": "or3-013-a",
        "choiceKey": "Ans",
        "text": "closed",
        "isCorrect": true
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Mathematical Closure); Ghilani & Wolf (15th ed., Ch. 10)",
      "steps": [
        "The description must close back to its starting point.",
        "A closed legal description must have a mathematical closure — the sum of departures (E-W components) and latitudes (N-S components) must equal zero. This confirms the description closes on itself.",
        "Write the answer in the form the prompt asks for. Check: The description must close back to its starting point."
      ],
      "trap": "Writing the right numbers in the wrong form — quadrant, units, or rounding — is the usual miss."
    },
    "trapNote": "Writing the right numbers in the wrong form — quadrant, units, or rounding — is the usual miss.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Mathematical Closure); Ghilani & Wolf (15th ed., Ch. 10)"
  },
  {
    "id": "OR3-014",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "In an aliquot part description \"S½ of the NE¼ of Section 22, T.4S., R.3W., Willamette Meridian,\" how many acres does this describe?",
    "explanation": "NE¼ of a section = 160 acres. S½ of that = 80 acres.",
    "hint": "160 ÷ 2 = ?",
    "source": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
    "choices": [
      {
        "id": "or3-014-a",
        "choiceKey": "A",
        "text": "80 acres",
        "isCorrect": true
      },
      {
        "id": "or3-014-b",
        "choiceKey": "B",
        "text": "40 acres",
        "isCorrect": false
      },
      {
        "id": "or3-014-c",
        "choiceKey": "C",
        "text": "160 acres",
        "isCorrect": false
      },
      {
        "id": "or3-014-d",
        "choiceKey": "D",
        "text": "320 acres",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)",
      "steps": [
        "160 ÷ 2 = ?",
        "NE¼ of a section = 160 acres. S½ of that = 80 acres.",
        "Check: 160 ÷ 2 = ?."
      ],
      "trap": "A common miss is choosing “40 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “40 acres” or “160 acres” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 3-114 (Aliquot Parts & Section Subdivision)"
  },
  {
    "id": "OR3-015",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "When describing a circular curve in a legal description, the minimum elements typically included are:",
    "explanation": "A circular curve requires: the radius, the delta angle (central angle), the chord bearing and length, and the arc length. Some descriptions also add the tangent length. At minimum, radius + delta + arc or chord are needed.",
    "hint": "Radius, delta, arc length, and chord.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Elements); ORS 92.050(8)",
    "choices": [
      {
        "id": "or3-015-a",
        "choiceKey": "A",
        "text": "Radius, central angle, arc length, and chord bearing and length",
        "isCorrect": true
      },
      {
        "id": "or3-015-b",
        "choiceKey": "B",
        "text": "Only the chord bearing and distance",
        "isCorrect": false
      },
      {
        "id": "or3-015-c",
        "choiceKey": "C",
        "text": "Only the arc length and radius",
        "isCorrect": false
      },
      {
        "id": "or3-015-d",
        "choiceKey": "D",
        "text": "The midpoint coordinate and tangent direction only",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Elements); ORS 92.050(8)",
      "steps": [
        "Radius, delta, arc length, and chord.",
        "A circular curve requires: the radius, the delta angle (central angle), the chord bearing and length, and the arc length. Some descriptions also add the tangent length. At minimum, radius + delta + arc or chord are needed.",
        "Check: Radius, delta, arc length, and chord."
      ],
      "trap": "A common miss is choosing “Only the chord bearing and distance” or “Only the arc length and radius” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Only the chord bearing and distance” or “Only the arc length and radius” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 4 — Circular Curve Elements); ORS 92.050(8)"
  },
  {
    "id": "OR3-016",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "A DLC reference legal description typically identifies a parcel by:",
    "explanation": "DLC parcels are identified by the claimant's name, the notification number, the county, and the quarter-section of the DLC. Because DLCs predate PLSS, they are referenced independently from the township-range system.",
    "hint": "Claimant name and notification number.",
    "source": "Donation Land Claim Act of 1850 (9 Stat. 496); Wattles, Writing Legal Descriptions (Ch. 6)",
    "choices": [
      {
        "id": "or3-016-a",
        "choiceKey": "A",
        "text": "Claimant's name, notification number, county, and position within the DLC",
        "isCorrect": true
      },
      {
        "id": "or3-016-b",
        "choiceKey": "B",
        "text": "Section-township-range only",
        "isCorrect": false
      },
      {
        "id": "or3-016-c",
        "choiceKey": "C",
        "text": "County assessor map number only",
        "isCorrect": false
      },
      {
        "id": "or3-016-d",
        "choiceKey": "D",
        "text": "Lot and block from a recorded plat",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Donation Land Claim Act of 1850 (9 Stat. 496); Wattles, Writing Legal Descriptions (Ch. 6)",
      "steps": [
        "Claimant name and notification number.",
        "DLC parcels are identified by the claimant's name, the notification number, the county, and the quarter-section of the DLC. Because DLCs predate PLSS, they are referenced independently from the township-range system.",
        "Check: Claimant name and notification number."
      ],
      "trap": "A common miss is choosing “Section-township-range only” or “County assessor map number only” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Section-township-range only” or “County assessor map number only” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Donation Land Claim Act of 1850 (9 Stat. 496); Wattles, Writing Legal Descriptions (Ch. 6)"
  },
  {
    "id": "OR3-017",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "Which statement best describes the \"caption\" portion of a legal description?",
    "explanation": "The caption identifies the state, county, township, range, section, and principal meridian — it locates the parcel within the public record framework before the detailed description begins.",
    "hint": "Identifies the geographic location in the public framework.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption Elements)",
    "choices": [
      {
        "id": "or3-017-a",
        "choiceKey": "A",
        "text": "Identifies state, county, T-R-S, and principal meridian — the geographic framework",
        "isCorrect": true
      },
      {
        "id": "or3-017-b",
        "choiceKey": "B",
        "text": "Lists the area in acres or square feet",
        "isCorrect": false
      },
      {
        "id": "or3-017-c",
        "choiceKey": "C",
        "text": "Defines the metes and bounds courses",
        "isCorrect": false
      },
      {
        "id": "or3-017-d",
        "choiceKey": "D",
        "text": "States the grantor and grantee names",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption Elements)",
      "steps": [
        "Identifies the geographic location in the public framework.",
        "The caption identifies the state, county, township, range, section, and principal meridian — it locates the parcel within the public record framework before the detailed description begins.",
        "Check: Identifies the geographic location in the public framework."
      ],
      "trap": "A common miss is choosing “Lists the area in acres or square feet” or “Defines the metes and bounds courses” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Lists the area in acres or square feet” or “Defines the metes and bounds courses” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 2 — Caption Elements)"
  },
  {
    "id": "OR3-018",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "If a legal description calls for \"more or less\" after an area figure, this language indicates:",
    "explanation": "\"More or less\" is a qualifier indicating the area is approximate. The actual boundary is controlled by the metes and bounds or other calls — not the area stated. Courts give more weight to bearing/distance calls than to area.",
    "hint": "Area is approximate; the boundary calls control.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 3 — Area Qualifiers & Hierarchy of Calls); ORS 93.310",
    "choices": [
      {
        "id": "or3-018-a",
        "choiceKey": "A",
        "text": "The area is approximate; boundary calls and monuments control",
        "isCorrect": true
      },
      {
        "id": "or3-018-b",
        "choiceKey": "B",
        "text": "The parcel area is guaranteed by the county assessor",
        "isCorrect": false
      },
      {
        "id": "or3-018-c",
        "choiceKey": "C",
        "text": "The description is legally invalid",
        "isCorrect": false
      },
      {
        "id": "or3-018-d",
        "choiceKey": "D",
        "text": "The area takes priority over boundary calls",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 3 — Area Qualifiers & Hierarchy of Calls); ORS 93.310",
      "steps": [
        "Area is approximate; the boundary calls control.",
        "\"More or less\" is a qualifier indicating the area is approximate. The actual boundary is controlled by the metes and bounds or other calls — not the area stated. Courts give more weight to bearing/distance calls than to area.",
        "Check: Area is approximate; the boundary calls control."
      ],
      "trap": "A common miss is choosing “The parcel area is guaranteed by the county assessor” or “The description is legally invalid” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The parcel area is guaranteed by the county assessor” or “The description is legally invalid” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 3 — Area Qualifiers & Hierarchy of Calls); ORS 93.310"
  },
  {
    "id": "OR3-019",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 3,
    "type": "single",
    "prompt": "In a legal description, a \"call for adjoiners\" means the boundary is defined by:",
    "explanation": "A call for adjoiners defines a boundary line as coinciding with the boundary of an adjacent parcel (e.g., \"along the easterly line of the Smith Tract\"). Adjoiners outrank bearing/distance calls in the hierarchy of calls.",
    "hint": "The adjacent parcel's boundary controls the line.",
    "source": "Wattles, Writing Legal Descriptions (Ch. 3 — Calls for Adjoiners); ORS 93.310",
    "choices": [
      {
        "id": "or3-019-a",
        "choiceKey": "A",
        "text": "The boundary of an adjacent parcel or ownership",
        "isCorrect": true
      },
      {
        "id": "or3-019-b",
        "choiceKey": "B",
        "text": "A deed recorded in the same year",
        "isCorrect": false
      },
      {
        "id": "or3-019-c",
        "choiceKey": "C",
        "text": "A calculated bearing from COGO",
        "isCorrect": false
      },
      {
        "id": "or3-019-d",
        "choiceKey": "D",
        "text": "The centerline of a public road",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Wattles, Writing Legal Descriptions (Ch. 3 — Calls for Adjoiners); ORS 93.310",
      "steps": [
        "The adjacent parcel's boundary controls the line.",
        "A call for adjoiners defines a boundary line as coinciding with the boundary of an adjacent parcel (e.g., \"along the easterly line of the Smith Tract\"). Adjoiners outrank bearing/distance calls in the hierarchy of calls.",
        "Check: The adjacent parcel's boundary controls the line."
      ],
      "trap": "A common miss is choosing “A deed recorded in the same year” or “A calculated bearing from COGO” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A deed recorded in the same year” or “A calculated bearing from COGO” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Wattles, Writing Legal Descriptions (Ch. 3 — Calls for Adjoiners); ORS 93.310"
  },
  {
    "id": "OR3-020",
    "examIds": [
      "or"
    ],
    "topicId": "or3",
    "syllabusItem": "or3",
    "difficulty": 2,
    "type": "single",
    "prompt": "The hierarchy of calls in a legal description, from highest to lowest priority, typically is:",
    "explanation": "The standard hierarchy is: (1) Natural monuments (rivers, ridgelines), (2) Artificial monuments (iron pipes, set stones), (3) Adjoiners, (4) Bearings and distances, (5) Area or quantity. Natural monuments carry the most weight.",
    "hint": "Natural > Artificial > Adjoiners > B&D > Area.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
    "choices": [
      {
        "id": "or3-020-a",
        "choiceKey": "A",
        "text": "Natural monuments, artificial monuments, adjoiners, bearings/distances, area",
        "isCorrect": true
      },
      {
        "id": "or3-020-b",
        "choiceKey": "B",
        "text": "Area, bearings/distances, adjoiners, monuments",
        "isCorrect": false
      },
      {
        "id": "or3-020-c",
        "choiceKey": "C",
        "text": "Bearings/distances, monuments, adjoiners, area",
        "isCorrect": false
      },
      {
        "id": "or3-020-d",
        "choiceKey": "D",
        "text": "Adjoiners, area, monuments, bearings/distances",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310",
      "steps": [
        "Natural > Artificial > Adjoiners > B&D > Area.",
        "The standard hierarchy is: (1) Natural monuments (rivers, ridgelines), (2) Artificial monuments (iron pipes, set stones), (3) Adjoiners, (4) Bearings and distances, (5) Area or quantity. Natural monuments carry the most weight.",
        "Check: Natural > Artificial > Adjoiners > B&D > Area."
      ],
      "trap": "A common miss is choosing “Area, bearings/distances, adjoiners, monuments” or “Bearings/distances, monuments, adjoiners, area” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Area, bearings/distances, adjoiners, monuments” or “Bearings/distances, monuments, adjoiners, area” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 4 — Hierarchy of Calls); ORS 93.310"
  },
  {
    "id": "OR4-013",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "For prescriptive easement in Oregon, the use must be:",
    "explanation": "A prescriptive easement in Oregon requires open, notorious, continuous, hostile (without permission), and adverse use for the statutory period (10 years). Unlike adverse possession, no exclusivity is required.",
    "hint": "Open, notorious, continuous, hostile — no exclusivity needed.",
    "source": "ORS 12.050; Thompson v. Scott, 270 Or 542 (1974) (Prescriptive Easements)",
    "choices": [
      {
        "id": "or4-013-a",
        "choiceKey": "A",
        "text": "Open, notorious, continuous, hostile (without permission) for 10 years",
        "isCorrect": true
      },
      {
        "id": "or4-013-b",
        "choiceKey": "B",
        "text": "Exclusive, notorious, hostile for 5 years",
        "isCorrect": false
      },
      {
        "id": "or4-013-c",
        "choiceKey": "C",
        "text": "With the owner's permission for 20 years",
        "isCorrect": false
      },
      {
        "id": "or4-013-d",
        "choiceKey": "D",
        "text": "Exclusively documented by a surveyor",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 12.050; Thompson v. Scott, 270 Or 542 (1974) (Prescriptive Easements)",
      "steps": [
        "Open, notorious, continuous, hostile — no exclusivity needed.",
        "A prescriptive easement in Oregon requires open, notorious, continuous, hostile (without permission), and adverse use for the statutory period (10 years). Unlike adverse possession, no exclusivity is required.",
        "Check: Open, notorious, continuous, hostile — no exclusivity needed."
      ],
      "trap": "A common miss is choosing “Exclusive, notorious, hostile for 5 years” or “With the owner's permission for 20 years” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Exclusive, notorious, hostile for 5 years” or “With the owner's permission for 20 years” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 12.050; Thompson v. Scott, 270 Or 542 (1974) (Prescriptive Easements)",
    "lookupAuthorityId": "ors-12"
  },
  {
    "id": "OR4-014",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the legal effect of \"avulsion\" on a boundary line formed by a stream?",
    "explanation": "Avulsion is the sudden and perceptible change of a watercourse. Unlike accretion (which moves the boundary), avulsion does NOT move the boundary — the original thread of the stream remains the boundary, even if the stream has moved to a new channel.",
    "hint": "Sudden change = boundary stays.",
    "source": "2009 BLM Manual § 8-81, § 8-90 (Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)",
    "choices": [
      {
        "id": "or4-014-a",
        "choiceKey": "A",
        "text": "The boundary stays at the original stream location — it does NOT follow the new channel",
        "isCorrect": true
      },
      {
        "id": "or4-014-b",
        "choiceKey": "B",
        "text": "The boundary moves to the new channel immediately",
        "isCorrect": false
      },
      {
        "id": "or4-014-c",
        "choiceKey": "C",
        "text": "The county must reset the boundary by survey",
        "isCorrect": false
      },
      {
        "id": "or4-014-d",
        "choiceKey": "D",
        "text": "The boundary is split between old and new channels",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 8-81, § 8-90 (Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)",
      "steps": [
        "Sudden change = boundary stays.",
        "Avulsion is the sudden and perceptible change of a watercourse. Unlike accretion (which moves the boundary), avulsion does NOT move the boundary — the original thread of the stream remains the boundary, even if the stream has moved to a new channel.",
        "Check: Sudden change = boundary stays."
      ],
      "trap": "A common miss is choosing “The boundary moves to the new channel immediately” or “The county must reset the boundary by survey” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The boundary moves to the new channel immediately” or “The county must reset the boundary by survey” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 8-81, § 8-90 (Avulsion); Brown’s Boundary Control (6th ed., Ch. 8)"
  },
  {
    "id": "OR4-015",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the legal effect of \"accretion\" on a boundary line along a navigable river?",
    "explanation": "Accretion is the gradual and imperceptible buildup of soil along a riverbank. For non-tidal navigable waters, the riparian owner gains title to the accreted land, and the boundary moves with the water.",
    "hint": "Gradual buildup = boundary moves with it.",
    "source": "2009 BLM Manual § 8-76 (Accretion); ORS 274.025; Brown’s Boundary Control (6th ed., Ch. 8)",
    "choices": [
      {
        "id": "or4-015-a",
        "choiceKey": "A",
        "text": "The boundary moves gradually with the water — the riparian owner gains the new land",
        "isCorrect": true
      },
      {
        "id": "or4-015-b",
        "choiceKey": "B",
        "text": "The boundary stays fixed regardless of deposition",
        "isCorrect": false
      },
      {
        "id": "or4-015-c",
        "choiceKey": "C",
        "text": "The state takes ownership of all accreted land",
        "isCorrect": false
      },
      {
        "id": "or4-015-d",
        "choiceKey": "D",
        "text": "The BLM must resurvey to account for the change",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 8-76 (Accretion); ORS 274.025; Brown’s Boundary Control (6th ed., Ch. 8)",
      "steps": [
        "Gradual buildup = boundary moves with it.",
        "Accretion is the gradual and imperceptible buildup of soil along a riverbank. For non-tidal navigable waters, the riparian owner gains title to the accreted land, and the boundary moves with the water.",
        "Check: Gradual buildup = boundary moves with it."
      ],
      "trap": "A common miss is choosing “The boundary stays fixed regardless of deposition” or “The state takes ownership of all accreted land” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The boundary stays fixed regardless of deposition” or “The state takes ownership of all accreted land” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 8-76 (Accretion); ORS 274.025; Brown’s Boundary Control (6th ed., Ch. 8)"
  },
  {
    "id": "OR4-016",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "Under ORS 105.620, for an adverse possession claim to succeed, the claimant's possession must include which element NOT required for prescriptive easement?",
    "explanation": "Adverse possession requires exclusivity — the claimant must possess the land to the exclusion of the true owner and the public. Prescriptive easement does NOT require exclusivity.",
    "hint": "Exclusivity is unique to adverse possession.",
    "source": "ORS 105.620(1)(a) (Exclusivity in Adverse Possession)",
    "choices": [
      {
        "id": "or4-016-a",
        "choiceKey": "A",
        "text": "Exclusivity",
        "isCorrect": true
      },
      {
        "id": "or4-016-b",
        "choiceKey": "B",
        "text": "Hostility",
        "isCorrect": false
      },
      {
        "id": "or4-016-c",
        "choiceKey": "C",
        "text": "Continuity",
        "isCorrect": false
      },
      {
        "id": "or4-016-d",
        "choiceKey": "D",
        "text": "Openness",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1)(a) (Exclusivity in Adverse Possession)",
      "steps": [
        "Exclusivity is unique to adverse possession.",
        "Adverse possession requires exclusivity — the claimant must possess the land to the exclusion of the true owner and the public. Prescriptive easement does NOT require exclusivity.",
        "Check: Exclusivity is unique to adverse possession."
      ],
      "trap": "A common miss is choosing “Hostility” or “Continuity” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Hostility” or “Continuity” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 105.620(1)(a) (Exclusivity in Adverse Possession)",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR4-017",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 2,
    "type": "single",
    "prompt": "Boundary by agreement (agreed boundary doctrine) in Oregon requires:",
    "explanation": "The agreed boundary doctrine applies when: (1) the true boundary is uncertain, (2) both parties agree to fix a boundary line, and (3) they recognize and treat that line as the true boundary. The agreement may be oral.",
    "hint": "Uncertainty + mutual agreement + recognition.",
    "source": "Oregon Common Law (Agreed-Boundary Doctrine); Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3)",
    "choices": [
      {
        "id": "or4-017-a",
        "choiceKey": "A",
        "text": "Uncertainty of true boundary, mutual agreement, and subsequent recognition of the line",
        "isCorrect": true
      },
      {
        "id": "or4-017-b",
        "choiceKey": "B",
        "text": "A recorded deed and survey",
        "isCorrect": false
      },
      {
        "id": "or4-017-c",
        "choiceKey": "C",
        "text": "Court approval and 10-year use",
        "isCorrect": false
      },
      {
        "id": "or4-017-d",
        "choiceKey": "D",
        "text": "County Surveyor certification",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Oregon Common Law (Agreed-Boundary Doctrine); Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3)",
      "steps": [
        "Uncertainty + mutual agreement + recognition.",
        "The agreed boundary doctrine applies when: (1) the true boundary is uncertain, (2) both parties agree to fix a boundary line, and (3) they recognize and treat that line as the true boundary. The agreement may be oral.",
        "Check: Uncertainty + mutual agreement + recognition."
      ],
      "trap": "A common miss is choosing “A recorded deed and survey” or “Court approval and 10-year use” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A recorded deed and survey” or “Court approval and 10-year use” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Oregon Common Law (Agreed-Boundary Doctrine); Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3)"
  },
  {
    "id": "OR4-018",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "\"Reliction\" occurs when:",
    "explanation": "Reliction (also called dereliction) occurs when water recedes permanently, exposing new dry land. The newly exposed land generally goes to the adjacent riparian owner, similar to accretion.",
    "hint": "Water recedes, exposing new dry land.",
    "source": "2009 BLM Manual § 8-76, § 8-84 (Reliction); Brown’s Boundary Control (6th ed., Ch. 8)",
    "choices": [
      {
        "id": "or4-018-a",
        "choiceKey": "A",
        "text": "Water permanently recedes, exposing new land that accrues to the riparian owner",
        "isCorrect": true
      },
      {
        "id": "or4-018-b",
        "choiceKey": "B",
        "text": "Water suddenly floods adjacent land permanently",
        "isCorrect": false
      },
      {
        "id": "or4-018-c",
        "choiceKey": "C",
        "text": "A road easement lapses due to non-use",
        "isCorrect": false
      },
      {
        "id": "or4-018-d",
        "choiceKey": "D",
        "text": "An adverse possession claim is abandoned",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "2009 BLM Manual § 8-76, § 8-84 (Reliction); Brown’s Boundary Control (6th ed., Ch. 8)",
      "steps": [
        "Water recedes, exposing new dry land.",
        "Reliction (also called dereliction) occurs when water recedes permanently, exposing new dry land. The newly exposed land generally goes to the adjacent riparian owner, similar to accretion.",
        "Check: Water recedes, exposing new dry land."
      ],
      "trap": "A common miss is choosing “Water suddenly floods adjacent land permanently” or “A road easement lapses due to non-use” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Water suddenly floods adjacent land permanently” or “A road easement lapses due to non-use” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "2009 BLM Manual § 8-76, § 8-84 (Reliction); Brown’s Boundary Control (6th ed., Ch. 8)"
  },
  {
    "id": "OR4-019",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "The doctrine of \"estoppel\" applied to boundary law means:",
    "explanation": "Estoppel in boundary law prevents a party from asserting a position contrary to one they previously represented to another party who relied on that representation to their detriment. A landowner who represented a boundary location cannot later dispute it.",
    "hint": "Can't contradict what you previously represented.",
    "source": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Boundary by Estoppel); Robillard & Wilson (6th ed., Ch. 11)",
    "choices": [
      {
        "id": "or4-019-a",
        "choiceKey": "A",
        "text": "A party cannot deny a boundary they previously represented, if another party relied on it",
        "isCorrect": true
      },
      {
        "id": "or4-019-b",
        "choiceKey": "B",
        "text": "The court can stop a survey from proceeding",
        "isCorrect": false
      },
      {
        "id": "or4-019-c",
        "choiceKey": "C",
        "text": "Adverse possession cannot proceed while a survey is ongoing",
        "isCorrect": false
      },
      {
        "id": "or4-019-d",
        "choiceKey": "D",
        "text": "An easement is extinguished after 10 years of non-use",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Boundary by Estoppel); Robillard & Wilson (6th ed., Ch. 11)",
      "steps": [
        "Can't contradict what you previously represented.",
        "Estoppel in boundary law prevents a party from asserting a position contrary to one they previously represented to another party who relied on that representation to their detriment. A landowner who represented a boundary location cannot later dispute it.",
        "Check: Can't contradict what you previously represented."
      ],
      "trap": "A common miss is choosing “The court can stop a survey from proceeding” or “Adverse possession cannot proceed while a survey is ongoing” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “The court can stop a survey from proceeding” or “Adverse possession cannot proceed while a survey is ongoing” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Brown’s Boundary Control and Legal Principles (6th ed., Ch. 3 — Boundary by Estoppel); Robillard & Wilson (6th ed., Ch. 11)"
  },
  {
    "id": "OR4-020",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 2,
    "type": "single",
    "prompt": "If a fence has been maintained on a location different from the surveyed boundary for over 10 years, Oregon courts may recognize this as:",
    "explanation": "A fence maintained in a location different from the title boundary, recognized by both parties as the boundary for 10+ years, may establish a boundary by acquiescence or practical location in Oregon courts.",
    "hint": "Long-standing fence + mutual recognition = possible boundary by acquiescence.",
    "source": "Oregon Common Law (Boundary by Acquiescence / Practical Location); ORS 105.705",
    "choices": [
      {
        "id": "or4-020-a",
        "choiceKey": "A",
        "text": "A boundary by acquiescence or practical location",
        "isCorrect": true
      },
      {
        "id": "or4-020-b",
        "choiceKey": "B",
        "text": "A trespass that must be immediately corrected",
        "isCorrect": false
      },
      {
        "id": "or4-020-c",
        "choiceKey": "C",
        "text": "An implied easement only, not a boundary",
        "isCorrect": false
      },
      {
        "id": "or4-020-d",
        "choiceKey": "D",
        "text": "Irrelevant to the legal boundary",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Oregon Common Law (Boundary by Acquiescence / Practical Location); ORS 105.705",
      "steps": [
        "Long-standing fence + mutual recognition = possible boundary by acquiescence.",
        "A fence maintained in a location different from the title boundary, recognized by both parties as the boundary for 10+ years, may establish a boundary by acquiescence or practical location in Oregon courts.",
        "Check: Long-standing fence + mutual recognition = possible boundary by acquiescence."
      ],
      "trap": "A common miss is choosing “A trespass that must be immediately corrected” or “An implied easement only, not a boundary” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “A trespass that must be immediately corrected” or “An implied easement only, not a boundary” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Oregon Common Law (Boundary by Acquiescence / Practical Location); ORS 105.705"
  },
  {
    "id": "OR4-021",
    "examIds": [
      "or"
    ],
    "topicId": "or4",
    "syllabusItem": "or4",
    "difficulty": 3,
    "type": "single",
    "prompt": "In Oregon, which act was a significant 2007 legislative change that altered adverse possession claims by requiring claimants to have a \"good faith belief\" they own the land?",
    "explanation": "Oregon HB 2971 (2007), codified at ORS 105.620, added the requirement that an adverse possession claimant must have had an honest, good faith belief that they owned the property — eliminating \"intentional trespass\" adverse possession claims.",
    "hint": "HB 2971 / 2007 — good faith belief required.",
    "source": "ORS 105.620(1)(b) (Oregon Honest-Belief Requirement)",
    "choices": [
      {
        "id": "or4-021-a",
        "choiceKey": "A",
        "text": "ORS 105.620 (as amended by HB 2971, 2007) — requires good faith belief of ownership",
        "isCorrect": true
      },
      {
        "id": "or4-021-b",
        "choiceKey": "B",
        "text": "ORS 672 — surveyor licensing law",
        "isCorrect": false
      },
      {
        "id": "or4-021-c",
        "choiceKey": "C",
        "text": "ORS 92 — subdivision plat law",
        "isCorrect": false
      },
      {
        "id": "or4-021-d",
        "choiceKey": "D",
        "text": "ORS 209 — county surveyor duties",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ORS 105.620(1)(b) (Oregon Honest-Belief Requirement)",
      "steps": [
        "HB 2971 / 2007 — good faith belief required.",
        "Oregon HB 2971 (2007), codified at ORS 105.620, added the requirement that an adverse possession claimant must have had an honest, good faith belief that they owned the property — eliminating \"intentional trespass\" adverse possession claims.",
        "Check: HB 2971 / 2007 — good faith belief required."
      ],
      "trap": "A common miss is choosing “ORS 672 — surveyor licensing law” or “ORS 92 — subdivision plat law” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “ORS 672 — surveyor licensing law” or “ORS 92 — subdivision plat law” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ORS 105.620(1)(b) (Oregon Honest-Belief Requirement)",
    "lookupAuthorityId": "ors-105"
  },
  {
    "id": "OR5-011",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "The Oregon Coordinate Reference System (OCRS) was designed to limit maximum scale distortion per zone to approximately:",
    "explanation": "OCRS was designed with small zones to limit scale distortion to 1:50,000 or less (20 ppm), making it more practical for local surveys than the statewide Oregon Lambert projection.",
    "hint": "1:50,000 (20 ppm) maximum distortion.",
    "source": "ODOT OCRS Handbook & User Guide (Ch. 2 — 20 ppm Distortion Design Goal); ORS 93.312",
    "choices": [
      {
        "id": "or5-011-a",
        "choiceKey": "A",
        "text": "1:50,000 (approximately 20 ppm)",
        "isCorrect": true
      },
      {
        "id": "or5-011-b",
        "choiceKey": "B",
        "text": "1:10,000 (approximately 100 ppm)",
        "isCorrect": false
      },
      {
        "id": "or5-011-c",
        "choiceKey": "C",
        "text": "1:100,000 (approximately 10 ppm)",
        "isCorrect": false
      },
      {
        "id": "or5-011-d",
        "choiceKey": "D",
        "text": "1:500 (2,000 ppm)",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "ODOT OCRS Handbook & User Guide (Ch. 2 — 20 ppm Distortion Design Goal); ORS 93.312",
      "steps": [
        "1:50,000 (20 ppm) maximum distortion.",
        "OCRS was designed with small zones to limit scale distortion to 1:50,000 or less (20 ppm), making it more practical for local surveys than the statewide Oregon Lambert projection.",
        "Check: 1:50,000 (20 ppm) maximum distortion."
      ],
      "trap": "A common miss is choosing “1:10,000 (approximately 100 ppm)” or “1:100,000 (approximately 10 ppm)” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1:10,000 (approximately 100 ppm)” or “1:100,000 (approximately 10 ppm)” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "ODOT OCRS Handbook & User Guide (Ch. 2 — 20 ppm Distortion Design Goal); ORS 93.312",
    "lookupAuthorityId": "ocrs"
  },
  {
    "id": "OR5-012",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 2,
    "type": "single",
    "prompt": "NAVD 88 is the current national vertical datum for the United States. What does it stand for?",
    "explanation": "NAVD 88 stands for North American Vertical Datum of 1988. It replaced NGVD 29 and is referenced to a tidal benchmark in Rimouski, Quebec.",
    "hint": "North American Vertical Datum, 1988.",
    "source": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)",
    "choices": [
      {
        "id": "or5-012-a",
        "choiceKey": "A",
        "text": "North American Vertical Datum of 1988",
        "isCorrect": true
      },
      {
        "id": "or5-012-b",
        "choiceKey": "B",
        "text": "National Average Vertical Datum 1988",
        "isCorrect": false
      },
      {
        "id": "or5-012-c",
        "choiceKey": "C",
        "text": "North American Vertical Distribution 1988",
        "isCorrect": false
      },
      {
        "id": "or5-012-d",
        "choiceKey": "D",
        "text": "Natural Adjustment for Vertical Differences 88",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)",
      "steps": [
        "North American Vertical Datum, 1988.",
        "NAVD 88 stands for North American Vertical Datum of 1988. It replaced NGVD 29 and is referenced to a tidal benchmark in Rimouski, Quebec.",
        "Check: North American Vertical Datum, 1988."
      ],
      "trap": "A common miss is choosing “National Average Vertical Datum 1988” or “North American Vertical Distribution 1988” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “National Average Vertical Datum 1988” or “North American Vertical Distribution 1988” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS NAVD 88 Documentation (Zilkoski et al., 1992 — Father Point/Rimouski Benchmark)"
  },
  {
    "id": "OR5-013",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the difference between \"ellipsoidal height\" (h) and \"orthometric height\" (H)?",
    "explanation": "Ellipsoidal height (h) is the geometric height above the reference ellipsoid (WGS84 or GRS80), measured along the ellipsoid normal. Orthometric height (H) is the height above the geoid (mean sea level). The relationship is: H = h − N, where N is the geoid undulation.",
    "hint": "h = ellipsoid, H = geoid (sea level). H = h − N.",
    "source": "NGS GEOID18 Technical Documentation (H = h − N); NCEES FS Reference Handbook — Geodesy",
    "choices": [
      {
        "id": "or5-013-a",
        "choiceKey": "A",
        "text": "h is above the ellipsoid; H is above the geoid (sea level). H = h − N.",
        "isCorrect": true
      },
      {
        "id": "or5-013-b",
        "choiceKey": "B",
        "text": "h and H are the same unless in mountainous terrain",
        "isCorrect": false
      },
      {
        "id": "or5-013-c",
        "choiceKey": "C",
        "text": "H is above the ellipsoid; h is above the geoid",
        "isCorrect": false
      },
      {
        "id": "or5-013-d",
        "choiceKey": "D",
        "text": "Both are referenced to mean sea level",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS GEOID18 Technical Documentation (H = h − N); NCEES FS Reference Handbook — Geodesy",
      "steps": [
        "h = ellipsoid, H = geoid (sea level). H = h − N.",
        "Ellipsoidal height (h) is the geometric height above the reference ellipsoid (WGS84 or GRS80), measured along the ellipsoid normal. Orthometric height (H) is the height above the geoid (mean sea level). The relationship is: H = h − N, where N is the geoid undulation.",
        "Check: h = ellipsoid, H = geoid (sea level). H = h − N."
      ],
      "trap": "A common miss is choosing “h and H are the same unless in mountainous terrain” or “H is above the ellipsoid; h is above the geoid” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “h and H are the same unless in mountainous terrain” or “H is above the ellipsoid; h is above the geoid” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS GEOID18 Technical Documentation (H = h − N); NCEES FS Reference Handbook — Geodesy"
  },
  {
    "id": "OR5-014",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 2,
    "type": "single",
    "prompt": "The Oregon Lambert Coordinate System uses which projection?",
    "explanation": "The Oregon Lambert Coordinate System uses a Lambert Conformal Conic projection. It is a single-zone system covering all of Oregon, suitable for statewide GIS but with higher distortion than SPCS or OCRS zones.",
    "hint": "Lambert Conformal Conic — one zone for all Oregon.",
    "source": "Oregon GIS Framework Standards (Oregon Statewide Lambert Projection, EPSG:2992); ODOT OCRS Handbook",
    "choices": [
      {
        "id": "or5-014-a",
        "choiceKey": "A",
        "text": "Lambert Conformal Conic",
        "isCorrect": true
      },
      {
        "id": "or5-014-b",
        "choiceKey": "B",
        "text": "Transverse Mercator",
        "isCorrect": false
      },
      {
        "id": "or5-014-c",
        "choiceKey": "C",
        "text": "Universal Transverse Mercator (UTM)",
        "isCorrect": false
      },
      {
        "id": "or5-014-d",
        "choiceKey": "D",
        "text": "Oblique Mercator",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Oregon GIS Framework Standards (Oregon Statewide Lambert Projection, EPSG:2992); ODOT OCRS Handbook",
      "steps": [
        "Lambert Conformal Conic — one zone for all Oregon.",
        "The Oregon Lambert Coordinate System uses a Lambert Conformal Conic projection. It is a single-zone system covering all of Oregon, suitable for statewide GIS but with higher distortion than SPCS or OCRS zones.",
        "Check: Lambert Conformal Conic — one zone for all Oregon."
      ],
      "trap": "A common miss is choosing “Transverse Mercator” or “Universal Transverse Mercator (UTM)” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Transverse Mercator” or “Universal Transverse Mercator (UTM)” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Oregon GIS Framework Standards (Oregon Statewide Lambert Projection, EPSG:2992); ODOT OCRS Handbook"
  },
  {
    "id": "OR5-015",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "NAD 83 was adopted in the United States to replace NAD 27. The primary improvement of NAD 83 over NAD 27 is:",
    "explanation": "NAD 83 uses the GRS80 ellipsoid, which is geocentric (Earth-centered), making it more accurate globally and compatible with GNSS (GPS). NAD 27 used the Clarke 1866 ellipsoid, referenced to a station in Kansas.",
    "hint": "GRS80 ellipsoid; geocentric; GPS compatible.",
    "source": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Geocentric Ellipsoid vs. NAD 27 / Clarke 1866)",
    "choices": [
      {
        "id": "or5-015-a",
        "choiceKey": "A",
        "text": "Uses the geocentric GRS80 ellipsoid, compatible with GPS/GNSS",
        "isCorrect": true
      },
      {
        "id": "or5-015-b",
        "choiceKey": "B",
        "text": "Is referenced to mean sea level rather than the ellipsoid",
        "isCorrect": false
      },
      {
        "id": "or5-015-c",
        "choiceKey": "C",
        "text": "Is only valid in Oregon and Washington",
        "isCorrect": false
      },
      {
        "id": "or5-015-d",
        "choiceKey": "D",
        "text": "Has a smaller ellipsoid suitable for mountainous areas",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Geocentric Ellipsoid vs. NAD 27 / Clarke 1866)",
      "steps": [
        "GRS80 ellipsoid; geocentric; GPS compatible.",
        "NAD 83 uses the GRS80 ellipsoid, which is geocentric (Earth-centered), making it more accurate globally and compatible with GNSS (GPS). NAD 27 used the Clarke 1866 ellipsoid, referenced to a station in Kansas.",
        "Check: GRS80 ellipsoid; geocentric; GPS compatible."
      ],
      "trap": "A common miss is choosing “Is referenced to mean sea level rather than the ellipsoid” or “Is only valid in Oregon and Washington” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Is referenced to mean sea level rather than the ellipsoid” or “Is only valid in Oregon and Washington” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NOAA Manual NOS NGS 5 (NAD 83 / GRS 80 Geocentric Ellipsoid vs. NAD 27 / Clarke 1866)"
  },
  {
    "id": "OR5-016",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "Oregon's State Plane Coordinate System has how many zones?",
    "explanation": "Oregon has two State Plane Coordinate System zones: Oregon North and Oregon South. Both use the Lambert Conformal Conic projection.",
    "hint": "Two zones: North and South.",
    "source": "NOAA Manual NOS NGS 5 (SPCS83 — Oregon North & Oregon South LCC Zones); ORS 93.312",
    "choices": [
      {
        "id": "or5-016-a",
        "choiceKey": "A",
        "text": "2 (Oregon North and Oregon South)",
        "isCorrect": true
      },
      {
        "id": "or5-016-b",
        "choiceKey": "B",
        "text": "1 (single statewide zone)",
        "isCorrect": false
      },
      {
        "id": "or5-016-c",
        "choiceKey": "C",
        "text": "3 (North, Central, South)",
        "isCorrect": false
      },
      {
        "id": "or5-016-d",
        "choiceKey": "D",
        "text": "5 (one per geographic region)",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NOAA Manual NOS NGS 5 (SPCS83 — Oregon North & Oregon South LCC Zones); ORS 93.312",
      "steps": [
        "Two zones: North and South.",
        "Oregon has two State Plane Coordinate System zones: Oregon North and Oregon South. Both use the Lambert Conformal Conic projection.",
        "Check: Two zones: North and South."
      ],
      "trap": "A common miss is choosing “1 (single statewide zone)” or “3 (North, Central, South)” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “1 (single statewide zone)” or “3 (North, Central, South)” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NOAA Manual NOS NGS 5 (SPCS83 — Oregon North & Oregon South LCC Zones); ORS 93.312"
  },
  {
    "id": "OR5-017",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "The geoid undulation (N) in Oregon ranges roughly from:",
    "explanation": "In Oregon, geoid undulations (N) range approximately from −22 meters to −30 meters (roughly −72 to −98 feet below the ellipsoid). This means orthometric heights are significantly greater than ellipsoidal heights in Oregon.",
    "hint": "Negative values; about −25 meters in Oregon.",
    "source": "NGS GEOID18 Technical Documentation (Oregon Geoid Undulation Range)",
    "choices": [
      {
        "id": "or5-017-a",
        "choiceKey": "A",
        "text": "−22 to −30 meters (the geoid is below the ellipsoid)",
        "isCorrect": true
      },
      {
        "id": "or5-017-b",
        "choiceKey": "B",
        "text": "+10 to +20 meters",
        "isCorrect": false
      },
      {
        "id": "or5-017-c",
        "choiceKey": "C",
        "text": "0 to −5 meters",
        "isCorrect": false
      },
      {
        "id": "or5-017-d",
        "choiceKey": "D",
        "text": "−100 to −150 meters",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS GEOID18 Technical Documentation (Oregon Geoid Undulation Range)",
      "steps": [
        "Negative values; about −25 meters in Oregon.",
        "In Oregon, geoid undulations (N) range approximately from −22 meters to −30 meters (roughly −72 to −98 feet below the ellipsoid). This means orthometric heights are significantly greater than ellipsoidal heights in Oregon.",
        "Check: Negative values; about −25 meters in Oregon."
      ],
      "trap": "A common miss is choosing “+10 to +20 meters” or “0 to −5 meters” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “+10 to +20 meters” or “0 to −5 meters” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS GEOID18 Technical Documentation (Oregon Geoid Undulation Range)"
  },
  {
    "id": "OR5-018",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 2,
    "type": "single",
    "prompt": "What does \"PDOP\" mean in GPS/GNSS survey context?",
    "explanation": "PDOP stands for Position Dilution of Precision. It is a measure of satellite geometry quality — a lower PDOP (ideally <4) means better satellite geometry and more accurate positioning.",
    "hint": "Lower is better. Satellite geometry quality.",
    "source": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook",
    "choices": [
      {
        "id": "or5-018-a",
        "choiceKey": "A",
        "text": "Position Dilution of Precision — a measure of satellite geometry quality",
        "isCorrect": true
      },
      {
        "id": "or5-018-b",
        "choiceKey": "B",
        "text": "Precision Data Output Point",
        "isCorrect": false
      },
      {
        "id": "or5-018-c",
        "choiceKey": "C",
        "text": "Periodic Data Output Protocol",
        "isCorrect": false
      },
      {
        "id": "or5-018-d",
        "choiceKey": "D",
        "text": "Projected Distance Over Projection",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook",
      "steps": [
        "Lower is better. Satellite geometry quality.",
        "PDOP stands for Position Dilution of Precision. It is a measure of satellite geometry quality — a lower PDOP (ideally <4) means better satellite geometry and more accurate positioning.",
        "Check: Lower is better. Satellite geometry quality."
      ],
      "trap": "A common miss is choosing “Precision Data Output Point” or “Periodic Data Output Protocol” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Precision Data Output Point” or “Periodic Data Output Protocol” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "Sickle, GPS for Land Surveyors (4th ed., Ch. 3 — Dilution of Precision); NCEES FS Reference Handbook"
  },
  {
    "id": "OR5-019",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "In RTK GPS surveying, what does the \"base station\" provide to the rover?",
    "explanation": "In RTK (Real-Time Kinematic) GPS, the base station sits on a known point and broadcasts real-time correction data (carrier phase corrections) to the rover. This allows the rover to achieve centimeter-level accuracy.",
    "hint": "Corrections broadcast from a known point to the rover.",
    "source": "NGS User Guidelines for Single Base Real Time GNSS Positioning (v3.1); Sickle, GPS for Land Surveyors (4th ed., Ch. 6)",
    "choices": [
      {
        "id": "or5-019-a",
        "choiceKey": "A",
        "text": "Real-time carrier phase corrections from a known control point",
        "isCorrect": true
      },
      {
        "id": "or5-019-b",
        "choiceKey": "B",
        "text": "Battery power to the rover unit",
        "isCorrect": false
      },
      {
        "id": "or5-019-c",
        "choiceKey": "C",
        "text": "A list of satellite IDs for download",
        "isCorrect": false
      },
      {
        "id": "or5-019-d",
        "choiceKey": "D",
        "text": "The final adjusted coordinates after post-processing",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS User Guidelines for Single Base Real Time GNSS Positioning (v3.1); Sickle, GPS for Land Surveyors (4th ed., Ch. 6)",
      "steps": [
        "Corrections broadcast from a known point to the rover.",
        "In RTK (Real-Time Kinematic) GPS, the base station sits on a known point and broadcasts real-time correction data (carrier phase corrections) to the rover. This allows the rover to achieve centimeter-level accuracy.",
        "Check: Corrections broadcast from a known point to the rover."
      ],
      "trap": "A common miss is choosing “Battery power to the rover unit” or “A list of satellite IDs for download” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “Battery power to the rover unit” or “A list of satellite IDs for download” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS User Guidelines for Single Base Real Time GNSS Positioning (v3.1); Sickle, GPS for Land Surveyors (4th ed., Ch. 6)"
  },
  {
    "id": "OR5-020",
    "examIds": [
      "or"
    ],
    "topicId": "or5",
    "syllabusItem": "or5",
    "difficulty": 3,
    "type": "single",
    "prompt": "What is the primary difference between CORS and a total station setup when performing control surveys?",
    "explanation": "CORS (Continuously Operating Reference Stations) provide GNSS control by continuous GPS observations at fixed reference stations; surveyors connect to these remotely for network corrections. A total station performs angle and distance measurements from a physically occupied point using optical/electronic methods.",
    "hint": "CORS = GNSS satellite-based; total station = optical from occupied point.",
    "source": "NGS CORS Network Documentation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 13 & Ch. 15)",
    "choices": [
      {
        "id": "or5-020-a",
        "choiceKey": "A",
        "text": "CORS provides GNSS-based control remotely; total stations use optical/EDM from an occupied point",
        "isCorrect": true
      },
      {
        "id": "or5-020-b",
        "choiceKey": "B",
        "text": "CORS is less accurate than total stations in all cases",
        "isCorrect": false
      },
      {
        "id": "or5-020-c",
        "choiceKey": "C",
        "text": "Total stations can work in any weather; CORS only works in clear sky",
        "isCorrect": false
      },
      {
        "id": "or5-020-d",
        "choiceKey": "D",
        "text": "CORS and total stations use the same measurement method",
        "isCorrect": false
      }
    ],
    "conceptIds": [],
    "walkthrough": {
      "problemType": "Oregon open-book authority / retracement",
      "authority": "NGS CORS Network Documentation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 13 & Ch. 15)",
      "steps": [
        "CORS = GNSS satellite-based; total station = optical from occupied point.",
        "CORS (Continuously Operating Reference Stations) provide GNSS control by continuous GPS observations at fixed reference stations; surveyors connect to these remotely for network corrections. A total station performs angle and distance measurements from a physically occupied point using optical/electronic methods.",
        "Check: CORS = GNSS satellite-based; total station = optical from occupied point."
      ],
      "trap": "A common miss is choosing “CORS is less accurate than total stations in all cases” or “Total stations can work in any weather; CORS only works in clear sky” — those choices answer a nearby idea, not the question that was asked."
    },
    "trapNote": "A common miss is choosing “CORS is less accurate than total stations in all cases” or “Total stations can work in any weather; CORS only works in clear sky” — those choices answer a nearby idea, not the question that was asked.",
    "citation": "NGS CORS Network Documentation; Ghilani & Wolf, Elementary Surveying (15th ed., Ch. 13 & Ch. 15)"
  }
];

export const LEGACY_RESOURCES: Resource[] = [
  {
    "id": "r-osbeels",
    "title": "OSBEELS — Licensing & Exam Info",
    "category": "Official",
    "url": "https://www.oregon.gov/osbeels/obtaining/Pages/Licensing-Exam-Information.aspx",
    "description": "Registration, dates, and requirements. Exam offered twice a year.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-syllabus",
    "title": "Oregon PLS Exam Syllabus (PDF)",
    "category": "Official",
    "url": "https://www.oregon.gov/osbeels/Documents/Syllabus/OR%20Specific%20Land%20Surveying%20Syllabus%20EDITED%2012-01-2025.pdf",
    "description": "Official OSBEELS exam syllabus — the blueprint for what you'll be tested on.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-breakdown",
    "title": "Exam Breakdown (Google Drive)",
    "category": "Official",
    "url": "https://drive.google.com/drive/folders/1SoATwizpUMU-YvOYxSn8-GwcU_Gk5hEo",
    "description": "PLSO-compiled exam topic breakdown and study guidance.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ncees",
    "title": "NCEES FS Reference Handbook",
    "category": "Official",
    "url": "https://ncees.org",
    "description": "The primary reference allowed during the FS exam.",
    "examIds": [
      "fs"
    ]
  },
  {
    "id": "r-ors",
    "title": "Oregon Revised Statutes (ORS)",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/Pages/ORS.aspx",
    "description": "Full ORS — always use the CURRENT version.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-oar",
    "title": "Oregon Administrative Rules (OAR)",
    "category": "Statutes",
    "url": "https://secure.sos.state.or.us/oard/processLogin.action",
    "description": "Official OAR database hosted by the Secretary of State.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors92",
    "title": "ORS 92 — Subdivisions & Partitions",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors092.html",
    "description": "Plat requirements, monumentation, definitions.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors93",
    "title": "ORS 93 — Conveyancing & Recording",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors093.html",
    "description": "Deed and recording requirements.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors105",
    "title": "ORS 105 — Property Rights (Adverse Possession)",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors105.html",
    "description": "Adverse possession (105.620), honest belief test.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors209",
    "title": "ORS 209 — County Surveyors",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors209.html",
    "description": "Survey filing (209.250), monument protection, right of entry.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors672",
    "title": "ORS 672 — Engineers & Land Surveyors",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors672.html",
    "description": "Licensure, OSBEELS authority, professional practice.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-oar820",
    "title": "OAR 820 — OSBEELS Rules",
    "category": "Statutes",
    "url": "https://secure.sos.state.or.us/oard/displayChapterRules.action?selectedChapter=6",
    "description": "Administrative rules for surveying practice & discipline.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-blm",
    "title": "BLM Manual of Surveying Instructions (2009)",
    "category": "Books",
    "url": "https://www.blm.gov/sites/default/files/Manual_Of_Surveying_Instructions_2009.pdf",
    "description": "The fundamental PLSS guide, as a free BLM PDF (38 MB). Chapter IV covers monumentation. ISBN 9780615348308.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-blm-lost",
    "title": "BLM Lost & Obliterated Corners",
    "category": "Books",
    "url": "https://drive.google.com/drive/folders/12q30XzMtfQH5438Qn34ZZWTyMBQi4N20",
    "description": "Corner restoration reference. PDF available via PLSO Google Drive.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-harbin",
    "title": "Surveyor Reference Manual — Harbin",
    "category": "Books",
    "url": "#",
    "description": "Comprehensive exam prep. ISBN 9781591261742.",
    "examIds": [
      "fs",
      "ps"
    ]
  },
  {
    "id": "r-vansickle",
    "title": "Surveying Solved Problems — Van Sickle",
    "category": "Books",
    "url": "#",
    "description": "FS & PS worked problems. ISBN 9781591264873.",
    "examIds": [
      "fs",
      "ps"
    ]
  },
  {
    "id": "r-wattles",
    "title": "Writing Legal Descriptions — Wattles",
    "category": "Books",
    "url": "#",
    "description": "Legal description writing guide. ISBN 9780960696284.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-brown",
    "title": "Brown's Boundary Control & Legal Principles",
    "category": "Books",
    "url": "#",
    "description": "Boundary law reference. ISBN 9781118431436.",
    "examIds": [
      "ps",
      "or"
    ]
  },
  {
    "id": "r-blacks",
    "title": "Black's Law Dictionary — Garner",
    "category": "Books",
    "url": "#",
    "description": "Legal definitions. ISBN 9780314613004.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-white",
    "title": "Casebook of Oregon DLCs — C. Albert White",
    "category": "Books",
    "url": "https://store2284171.ecwid.com/A-Casebook-of-Oregon-Donation-Land-Claims-By-C-Albert-White-p24939274",
    "description": "Oregon Donation Land Claim history & casework.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-gd-legal",
    "title": "Legal Descriptions (PLSO Drive)",
    "category": "PLSO Drive",
    "url": "https://drive.google.com/drive/folders/1hqkmWgmXZJYjRNV0JAJK3eyBZ_FIfaBR",
    "description": "Sample legal descriptions recorded in Oregon + boundary references.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-gd-blm",
    "title": "BLM PDFs (PLSO Drive)",
    "category": "PLSO Drive",
    "url": "https://drive.google.com/drive/folders/12q30XzMtfQH5438Qn34ZZWTyMBQi4N20",
    "description": "BLM Manual PDF + corner restoration reference.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-gd-geodetic",
    "title": "Geodetic / OCRS (PLSO Drive)",
    "category": "PLSO Drive",
    "url": "https://drive.google.com/drive/folders/1kGroVOLx69bxvHkG_Oua3aqYAYrgcReG",
    "description": "OCRS Handbook, GNSS info, map projection references.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-gd-water",
    "title": "Water Boundaries (PLSO Drive)",
    "category": "PLSO Drive",
    "url": "https://drive.google.com/drive/folders/1HHievIu6BmUNUbsu41r3vGSmWdDp-fua",
    "description": "Historical water boundary resources for Oregon.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ocrs",
    "title": "OCRS Handbook (ODOT)",
    "category": "Geodetic",
    "url": "https://www.oregon.gov/ODOT/ETA/Pages/OCRS.aspx",
    "description": "Oregon Coordinate Reference System — low-distortion projections, SB 877.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-plso",
    "title": "PLSO PLS Exam Study Hub",
    "category": "Community",
    "url": "https://plso.org/PLS-Exam-Study",
    "description": "PLSO & OrYSN compiled study resources for the Oregon PLS exam.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-hp35-dzign",
    "title": "D'Zign Surveying Solutions (HP 35s)",
    "category": "Calculator",
    "url": "https://www.calculatorsource.com/dz-35s-survey.html",
    "description": "Best beginner HP 35s program guide. Programs build on each other, includes sample problems. Recommended #1 by most surveyors. (~$30)",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-easycogo",
    "title": "Easycogo HP 35s Programs",
    "category": "Calculator",
    "url": "https://www.easycogo.com/hp35s.htm",
    "description": "Feature-rich: menu system, 350-point storage, traverse chaining, curve traverse. (~$50)",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-mndot",
    "title": "MnDOT HP-35s Program Suite (FREE)",
    "category": "Calculator",
    "url": "https://www.dot.state.mn.us/surveying/software/hp35s-programs.pdf",
    "description": "FREE comprehensive PDF. Inverse, intersections, traverse, curves, resections. Best free option.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-foose",
    "title": "Jason Foose / American Surveyor HP 35s Series (FREE)",
    "category": "Calculator",
    "url": "https://cdn.ymaws.com/www.mnsurveyor.com/resource/resmgr/2020-annual-meeting/hp_35s_calculator_article_co.pdf",
    "description": "FREE multi-part series teaching HP 35s programming. Traverse, curve traverse, COGO from scratch.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-wollindina",
    "title": "Wollindina HP-35s Collection (FREE PDFs)",
    "category": "Calculator",
    "url": "https://www.wollindina.com/index.php/hp-calculators/hp-35s-calculator",
    "description": "FREE: closure with area, triangles, resection, Crandall adjustment. Well-documented.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-hp33s",
    "title": "HP 33s/35s Surveyor Programs",
    "category": "Calculator",
    "url": "https://www.hp33ssurveyor.com/",
    "description": "Programs for HP 33s and 35s with video tutorials. South azimuth option. (~$40)",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-hp35-manual",
    "title": "HP 35s Official User Manual (PDF)",
    "category": "Calculator",
    "url": "https://support.hp.com/us-en/product/hp-35s-scientific-calculator/3226058/manuals",
    "description": "Official HP 35s guide — programming, flag registers, subroutines, all keystroke sequences.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-ti36x-guide",
    "title": "TI-36X Pro Reference Guide (NCEES Approved)",
    "category": "Calculator",
    "url": "https://education.ti.com/en/guidebook/details/en/DC02EEDDB46140A38804E5E9FCBB51A8/ti36xpro",
    "description": "TI-36X Pro is NCEES-approved for FS/PS. Not programmable but handles DMS, trig, stats, complex numbers.",
    "examIds": [
      "fs",
      "ps"
    ]
  },
  {
    "id": "r-book-brown",
    "title": "Brown's Boundary Control and Legal Principles",
    "category": "Books",
    "url": "https://www.amazon.com/dp/1118431430",
    "description": "Standard boundary law reference. Hierarchy of calls, monuments, senior/junior rights, retracement. ISBN 9781118431436.",
    "examIds": [
      "fs",
      "ps",
      "or"
    ]
  },
  {
    "id": "r-book-blacks",
    "title": "Black's Law Dictionary",
    "category": "Books",
    "url": "https://www.amazon.com/dp/031498741X",
    "description": "Essential legal dictionary for open-book Oregon exam. Adverse possession, easement, conveyance. ISBN 9780314613004.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors12",
    "title": "ORS 12 — Limitations of Actions",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors012.html",
    "description": "Statute of limitations — adverse possession and prescriptive easement timing.",
    "examIds": [
      "or"
    ]
  },
  {
    "id": "r-ors271",
    "title": "ORS 271 — Public Ways and Works",
    "category": "Statutes",
    "url": "https://www.oregonlegislature.gov/bills_laws/ors/ors271.html",
    "description": "Vacation of streets, ROW abandonment. Plat and boundary relevance.",
    "examIds": [
      "or"
    ]
  }
];
