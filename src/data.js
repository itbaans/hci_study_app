// src/data.js - Enhanced Version

// --- HELPER FOR FORMATTING ---
const bullets = (items) => (
  <ul style={{ paddingLeft: '15px', margin: '5px 0' }}>
    {items.map((it, i) => <li key={i} style={{ marginBottom: '4px' }}>{it}</li>)}
  </ul>
);

const formula = (text) => (
  <code style={{ 
    background: '#f4f4f4', 
    padding: '4px 8px', 
    borderRadius: '4px',
    fontFamily: 'monospace',
    display: 'block',
    margin: '8px 0'
  }}>{text}</code>
);

/* =========================================================================
   PDF 1: BASIC DESIGN RULES & RESEARCH METHODS
   ========================================================================= */
export const pdf1Data = [
  // TREE 1: DESIGN RULES
  {
    id: 'root1', 
    label: 'Basic Design Rules',
    content: <div><strong>Core principles impacting perception and usability.</strong></div>,
    children: [
      {
        label: 'Accessibility',
        content: <div>
          <p>Making designs usable by people of diverse abilities without special adaptation. Also called <em>universal design</em> or <em>inclusive design</em>.</p>
          <strong>4 Characteristics:</strong>
          {bullets([
            'Perceptibility: Must be perceivable regardless of sensory abilities (vision/hearing/touch)',
            'Operability: Everyone can use components (buttons/navigation) regardless of physical abilities',
            'Simplicity: Easy to understand regardless of experience, literacy, or concentration level',
            'Forgiveness: Minimize occurrence and consequences of errors (Undo options)'
          ])}
          <strong>Real-World Examples:</strong>
          {bullets([
            'Screen readers (NVDA, VoiceOver) require ARIA labels in HTML',
            'Elevator buttons at wheelchair-accessible height',
            'ATM headphone jacks for voice guidance'
          ])}
        </div>
      },
      {
        label: 'The 80/20 Rule (Pareto Principle)',
        content: <div>
          <p><strong>Juran's Principle / Vital Few & Trivial Many:</strong> 80% of effects are caused by 20% of variables.</p>
          <strong>Applications in HCI:</strong>
          {bullets([
            'Usage: 80% of product usage involves only 20% of features',
            'Revenue: 80% of company revenue from 20% of products',
            'Errors: 80% of system errors caused by 20% of bugs'
          ])}
          <strong>Design Strategy:</strong> Focus resources on the critical 20%. Hide non-critical features to reduce clutter.
          <br/><br/>
          <strong>Example: Microsoft Office Ribbon</strong>
          <br/>Analysis showed users only used a small fraction of Word's capabilities (Bold, Italic, Paste, Save). These were made prominent in the "Home" ribbon, while complex tools were tucked away in other tabs.
        </div>
      },
      {
        label: 'Affordance',
        content: <div>
          <p><strong>Definition:</strong> A property where physical characteristics of an object influence its function. Popularized by Don Norman.</p>
          <strong>Types:</strong>
          {bullets([
            'Positive Affordance: Design implies correct usage (handle implies pull)',
            'Negative Affordance: Design implies incorrect usage or prevents usage'
          ])}
          <strong>Mental Models:</strong> Designs must match user beliefs about how the system works.
          {bullets([
            'Hide implementation details (code/backend)',
            'Make products simple, familiar, flexible',
            'Provide immediate feedback'
          ])}
          <strong>Examples:</strong>
          {bullets([
            'Physical: Flat plate on door affords "pushing"; vertical handle affords "pulling" (Norman Door problem)',
            'Digital: Button with drop-shadow looks 3D and "pressable"; blue underlined text affords "hyperlink"'
          ])}
        </div>
      },
      {
        label: 'Mathematical Laws',
        content: <div><strong>Math principles applied to UI interaction speed.</strong></div>,
        children: [
          {
            label: "Hick's Law",
            content: <div>
              <strong>Decision Time:</strong> The time required to make a decision increases logarithmically as the number of alternatives increases.
              {formula('RT = a + b log₂(n)')}
              <strong>Where:</strong>
              {bullets([
                'RT = Response Time',
                'a = Total time not involved in decision making',
                'b = Empirical constant (~0.155s for humans)',
                'n = Number of equally probable alternatives'
              ])}
              <strong>Example Calculation:</strong>
              <br/>If detecting an alarm takes 2 seconds (a = 2) and there are 5 buttons (n = 5):
              <br/>RT = 2 + 0.155 × log₂(5) = 2 + 0.155 × 2.32 ≈ 2.36 seconds
              <br/><br/>
              <strong>Application: Simplifying Menus</strong>
              <br/>Netflix categorizes content into "Trending," "Action," etc., rather than showing an alphabetical list of 5,000 movies. This reduces n in the immediate view, lowering RT.
            </div>
          },
          {
            label: "Fitts' Law",
            content: <div>
              <strong>Movement Time:</strong> The time required to rapidly move to a target is a function of the ratio between distance and target width.
              {formula('MT = a + b log₂(D/S + 1)')}
              <strong>Where:</strong>
              {bullets([
                'MT = Movement Time',
                'a = Start/stop time (intercept, e.g., 0.230 sec)',
                'b = Speed of device (slope, e.g., 0.166 sec)',
                'D = Distance from starting point to target',
                'S = Size (width) of target'
              ])}
              <strong>Key Takeaway:</strong> To decrease movement time, decrease distance (D) or increase target size (S).
              <br/><br/>
              <strong>Real-World Applications:</strong>
              {bullets([
                'Infinite Width: Screen edges/corners are easiest targets (cursor cannot overshoot) - Windows Start button, Mac Apple menu',
                'Context Menus: Right-click opens menu at cursor location, reducing D to near zero'
              ])}
            </div>
          }
        ]
      },
      {
        label: 'Visual Layout Principles',
        content: <div><strong>Composition rules for visual harmony and clarity.</strong></div>,
        children: [
          {
            label: 'Golden Ratio',
            content: <div>
              <strong>Ratio: 1.618 (Phi φ)</strong>
              {formula('(a + b)/a = a/b = φ ≈ 1.618')}
              <p>Dividing a line so that longer part ÷ smaller part = whole length ÷ longer part.</p>
              <strong>Fibonacci Sequence:</strong> 0, 1, 1, 2, 3, 5, 8, 13... (each number is sum of two preceding). Ratio of consecutive Fibonacci numbers approximates Golden Ratio.
              <br/><br/>
              <strong>Applications:</strong>
              {bullets([
                'Golden Spiral guides the eye in designs',
                'Twitter Logo: Constructed using circles with diameters following Golden Ratio',
                'Typography: Heading font sizes often follow ratio (16px body × 1.618 ≈ 26px header)'
              ])}
            </div>
          },
          {
            label: 'Rule of Thirds',
            content: <div>
              <p>Divide image into 9 equal parts (3×3 grid). Place important compositional elements along lines or intersections.</p>
              <strong>Applications:</strong>
              {bullets([
                'Photography: Famous Ali vs. Liston photo shows Ali framed on vertical third line',
                'Websites: Hero images place main subject on right/left third, leaving space for text overlay'
              ])}
            </div>
          },
          {
            label: 'Signal-to-Noise Ratio',
            content: <div>
              <strong>Definition:</strong> Ratio of relevant information (Signal) to irrelevant information (Noise).
              {bullets([
                'Signal: The message you want to communicate',
                'Noise: Visual clutter, unclear graphs, ambiguous icons, unnecessary decoration'
              ])}
              <strong>Goal:</strong> Maximize Signal, Minimize Noise.
              <br/><br/>
              <strong>Tufte's Data-Ink Ratio:</strong> In charts, any ink that doesn't represent data (heavy grid lines, 3D effects, background patterns) is noise and should be removed.
            </div>
          }
        ]
      }
    ]
  },
  // TREE 2: RESEARCH METHODS
  {
    id: 'root2', 
    label: 'Research Methods in HCI',
    content: <div><strong>Scientific evaluation of HCI systems through experimental research.</strong></div>,
    children: [
      {
        label: 'Types of Behavioral Research',
        content: <div>
          <strong>1. Descriptive Investigations:</strong> Constructing accurate descriptions.
          {bullets(['Methods: Observations, field studies, focus groups', 'Claim: "X is happening"'])}
          <strong>2. Relational Investigations:</strong> Identifying relationships between factors.
          {bullets(['Methods: Correlations, surveys', 'Claim: "X is related to Y" (correlation ≠ causation)'])}
          <strong>3. Experimental Research:</strong> Establishing causal relationships.
          {bullets(['Methods: Controlled experiments', 'Claim: "X is responsible for Y"'])}
        </div>
      },
      {
        label: 'Variables in Experiments',
        content: <div>
          <strong>Independent Variable (IV) - The Cause:</strong>
          <br/>The factor the researcher manipulates or controls.
          <br/><em>HCI Examples: Device type (Mouse vs Trackpad), Interface color, User age, Context of use</em>
          <br/><br/>
          <strong>Dependent Variable (DV) - The Effect:</strong>
          <br/>The outcome the researcher measures.
          <br/><em>HCI Examples: Efficiency (time), Accuracy (error rate), Satisfaction (Likert scale), Cognitive load (NASA-TLX)</em>
        </div>
      },
      {
        label: 'Hypothesis Testing',
        content: <div>
          <p>An experiment starts with a hypothesis—a precise, testable problem statement.</p>
          <strong>Null Hypothesis (H₀):</strong> States there is no difference between experimental treatments.
          <br/><em>Example: "Mouse speed is equal to Touchscreen speed"</em>
          <br/><br/>
          <strong>Alternative Hypothesis (H₁):</strong> Mutually exclusive to H₀. States a difference exists.
          <br/><em>Example: "Mouse speed is NOT equal to Touchscreen speed"</em>
          <br/><br/>
          <strong>Goal:</strong> Find statistical evidence to reject the Null Hypothesis.
        </div>,
        children: [
          {
            label: 'Statistical Errors',
            content: <div>
              <strong>Type I Error (α) - False Positive - "Gullibility":</strong>
              <br/>Rejecting null hypothesis when it's actually true. Usually set α = 0.05 (5% chance).
              <br/><br/>
              <strong>Type II Error (β) - False Negative - "Blindness":</strong>
              <br/>Failing to reject null hypothesis when it's false.
              <br/><br/>
              <strong>Statistical Power (1 - β):</strong> Probability of successfully rejecting a false null hypothesis.
              <br/><br/>
              <strong>Trade-off:</strong> Lowering α reduces Type I errors but increases risk of Type II errors. In research, Type I errors are generally considered worse (claiming a discovery that doesn't exist).
            </div>
          }
        ]
      },
      {
        label: 'Experimental Design Structures',
        content: <div><strong>How to assign participants to conditions.</strong></div>,
        children: [
          {
            label: 'Between-Subjects Design',
            content: <div>
              <p><strong>Each participant experiences only ONE condition.</strong></p>
              <strong>Advantages:</strong>
              {bullets(['No learning effect (cleaner data)', 'Shorter time per user'])}
              <strong>Disadvantages:</strong>
              {bullets(['Individual differences (one group might naturally be faster/smarter)', 'Requires larger sample size'])}
              <strong>Use When:</strong> Tasks are simple, or learning effects would ruin the study (e.g., solving a puzzle).
            </div>
          },
          {
            label: 'Within-Subjects Design',
            content: <div>
              <p><strong>Each participant experiences ALL conditions.</strong></p>
              <strong>Advantages:</strong>
              {bullets(['Requires fewer participants', 'Controls for individual differences (comparing user against themselves)'])}
              <strong>Disadvantages:</strong>
              {bullets(['Learning Effect (users get better over time)', 'Fatigue effects'])}
              <strong>Use When:</strong> Participant pool is small, or individual variance is high.
            </div>
          },
          {
            label: 'Factorial Design',
            content: <div>
              <p><strong>Used when investigating more than one Independent Variable.</strong></p>
              <strong>Purpose:</strong> Allows study of <em>Interaction Effects</em>.
              <br/><br/>
              <strong>Interaction Effect:</strong> When the effect of one variable depends on the level of another.
              <br/><br/>
              <strong>Example:</strong> A touchscreen might be faster than a mouse for novices, but slower for experts. The effect of "Device" depends on "Experience Level."
            </div>
          }
        ]
      },
      {
        label: 'Reliability & Errors',
        content: <div>
          <strong>Random Errors (Noise):</strong> Occur by chance. Can be reduced by increasing sample size.
          <br/><br/>
          <strong>Systematic Errors (Bias):</strong> Push values in one specific direction. Cannot be fixed by sample size alone.
          <br/><br/>
          <strong>Sources of Bias:</strong>
          {bullets([
            'Measurement instruments (e.g., stopwatch running fast)',
            'Experimental procedures (testing one group in morning, one at night)',
            'Participants (recruiting only tech-savvy students)',
            'Experimenter behavior (subconsciously guiding participants)',
            'Environment (noise, temperature)'
          ])}
        </div>
      },
      {
        label: 'Randomization',
        content: <div>
          <p>To ensure validity, participants must be assigned to conditions randomly to prevent bias.</p>
          {bullets([
            'Neither participant nor investigator can predict assignment',
            'Methods: Random number tables, software randomization (Python, Excel)'
          ])}
        </div>
      },
      {
        label: 'Experiment Lifecycle',
        content: <div>
          <strong>8 Steps:</strong>
          {bullets([
            '1. Identify Hypothesis: Define the problem',
            '2. Specify Design: Choose Between/Within-subject',
            '3. Pilot Study: "Dry run" to test procedure and equipment',
            '4. Recruit Participants: Match target demographics',
            '5. Run Data Collection: Greet, consent, training, actual tasks, debriefing, payment',
            '6. Analyze Data: Run statistical tests (T-test, ANOVA)',
            '7. Report Results: Publish findings',
            '8. Iterate: Refine based on results'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   PDF 2: USABILITY DESIGN & EVALUATION
   ========================================================================= */
export const pdf2Data = [
  {
    id: 'root1', 
    label: 'Usability Objectives',
    content: <div><strong>Aligning Organization Goals, User Needs, and Guidelines for successful design.</strong></div>,
    children: [
      {
        label: 'Three Competing Interests',
        content: <div>
          <strong>Must align:</strong>
          {bullets([
            'Organization\'s Objectives: Business goals (sales, lead generation)',
            'User\'s Needs: What visitors want to achieve (find info, complete tasks quickly)',
            'Web Guidelines: Compliance with standards (W3C, Accessibility)'
          ])}
        </div>
      },
      {
        label: 'Measurable Usability Goals',
        content: <div>
          <p>Goals must be defined during <strong>Kickoff Meetings</strong>. A goal is only useful if it is measurable.</p>
          <strong>Categories:</strong>
          {bullets([
            'Time: How long to complete a task? (locate info, recover from error)',
            'Accuracy: How many errors? (unproductive searches, misinterpretations)',
            'Overall Success: Can user complete task without help?',
            'Satisfaction: Subjective happiness (Likert scales)'
          ])}
          <br/>
          <strong>⚠️ Critical Insight: Performance > Satisfaction</strong>
          <br/>Users often give high satisfaction ratings (to be polite or blame themselves) even when failing tasks. Performance measures (Time/Accuracy) are more reliable.
        </div>,
        children: [
          {
            label: 'Levels of Measurement',
            content: <div>
              <strong>1. Website Level (High-level):</strong>
              <br/><em>Example: "95% of travelers will be able to make their own airline reservations"</em>
              <br/><br/>
              <strong>2. Scenario Level (Workflows across pages):</strong>
              <br/><em>Example: "90% of users will find a specific thyroid cancer article within 3 minutes"</em>
              <br/><br/>
              <strong>3. Page Level (Micro-interactions):</strong>
              <br/><em>Example: "Page downloads in 5 seconds or less on broadband"</em>
            </div>
          }
        ]
      },
      {
        label: 'Meeting User Needs',
        content: <div>
          <strong>Research Methods:</strong>
          {bullets([
            'Feedback Analysis: Review emails and support call logs',
            'Log Analysis: Evaluate web logs and search queries (what can\'t people find?)',
            'Surveys & Tests: Conduct online surveys or formal usability tests'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2', 
    label: 'Heuristic Evaluation',
    content: <div><strong>Usability inspection by experts using established principles (rules of thumb).</strong></div>,
    children: [
      {
        label: "Nielsen's 10 Heuristics",
        content: <div>
          <p>A small set of evaluators (1-3 experts) examine the interface against these principles:</p>
          {bullets([
            '1. Visibility of system status: User always knows what\'s happening (loading spinners)',
            '2. Match between system and real world: Use familiar language/metaphors (trash can icon)',
            '3. User control and freedom: Support Undo/Redo',
            '4. Consistency and standards: Follow platform conventions',
            '5. Error prevention: Design to prevent slips (confirmation dialogs)',
            '6. Recognition rather than recall: Minimize cognitive load; don\'t make users remember data',
            '7. Flexibility and efficiency: Accelerators for experts (keyboard shortcuts)',
            '8. Aesthetic and minimalist design: Remove irrelevant information',
            '9. Help users recognize, diagnose, and recover from errors: Plain language error messages',
            '10. Help and documentation: Easy to search, focused on tasks'
          ])}
        </div>
      },
      {
        label: 'Gerhardt-Powals Heuristics',
        content: <div>
          <p><strong>Focus: Cognitive Engineering</strong> - Data processing and cognitive load reduction.</p>
          {bullets([
            'Automate unwanted workload: Do calculations for the user',
            'Reduce uncertainty: Display data clearly',
            'Fuse data: Combine lower-level data into high-level summaries',
            'Judicious Redundancy: Provide multiple ways to perceive data (color coding + text labels)'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3', 
    label: 'Evaluation Methods',
    content: <div><strong>Different approaches to test systems in various settings.</strong></div>,
    children: [
      {
        label: 'Lab-Based Usability Testing',
        content: <div>
          <p><strong>Controlled environment testing</strong> with observation rooms (often one-way mirrors).</p>
          <strong>Setup:</strong> Designers watch from observation room while facilitator interacts with user.
          <br/><br/>
          <strong>Data Collected:</strong>
          {bullets([
            'Quantitative: Time to complete, number of errors, navigation path, recovery time',
            'Qualitative: Video recording, keystroke logging, satisfaction surveys'
          ])}
          <strong>Sample Size:</strong> 5-10 participants typically finds most serious problems.
          <br/><br/>
          <strong>Modern Equipment Trends:</strong>
          {bullets([
            'Tobii Glasses: Wearable eye-tracking that looks like normal eyewear',
            'Mobile Phones: High-quality recording eliminates bulky cameras'
          ])}
        </div>
      },
      {
        label: 'Remote Testing',
        content: <div>
          <p><strong>Evaluator and participant separated in space/time.</strong></p>
          <strong>Types:</strong>
          {bullets([
            'Synchronous: Live via Zoom/Teams',
            'Asynchronous: User completes tasks alone; software records screen'
          ])}
          <strong>Drivers:</strong> COVID-19 pandemic accelerated adoption.
          <br/><br/>
          <strong>Pros:</strong>
          {bullets([
            'Test more people globally',
            'Participants in natural environment',
            'Better for participants with disabilities',
            'More diverse geographic representation'
          ])}
          <strong>Cons:</strong>
          {bullets([
            'Cannot fix technical issues (hardware failures)',
            'Lack of personal connection',
            'Harder to observe subtle behaviors'
          ])}
        </div>
      },
      {
        label: 'In-the-Wild Studies',
        content: <div>
          <p><strong>Deploy prototypes in natural settings</strong> (homes, offices, streets) over extended periods.</p>
          <strong>Goals:</strong>
          {bullets([
            'Understand long-term technology impact on behavior',
            'How users appropriate technology in unexpected ways',
            'Natural context usage patterns'
          ])}
          <strong>Duration:</strong> Often 2-4 weeks for complex products.
          <br/><br/>
          <strong>Data Collection Methods:</strong>
          {bullets(['User diaries', 'Automatic usage logging', 'Follow-up interviews'])}
          <br/>
          <strong>Example: Painpad Study</strong>
          <br/>Device for patients to log pain levels after surgery in UK hospitals. 54 patients (mean age 64.6). Device prompted every 2 hours. Findings: High satisfaction (4.63/5), patients logged more than nurses, but privacy was a major concern in shared hospital wards.
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Case Studies',
    content: <div><strong>Real-world evaluation examples demonstrating different methods.</strong></div>,
    children: [
      {
        label: 'iPad Usability Study (2010)',
        content: <div>
          <strong>Researchers:</strong> Budiu & Nielsen
          <br/><strong>Context:</strong> Conducted secretly before iPad launch to help 3rd party developers.
          <br/><br/>
          <strong>Method:</strong> Lab-based, rapid testing in two cities (Fremont, Chicago). 7 participants with iPhone experience.
          <br/><br/>
          <strong>Procedure:</strong>
          {bullets([
            'Informed consent (confidentiality crucial)',
            'Exploratory phase (free use)',
            'Specific tasks (e.g., "Find apple pie recipe on Epicurious", "Buy iPad on eBay")'
          ])}
          <strong>Findings:</strong> Users struggled with tap areas (affordance issues), got lost in apps, found web access difficult.
          <br/><br/>
          <strong>Limitation:</strong> Short-term lab study; didn't capture how people fit iPad into daily lives over time.
        </div>
      },
      {
        label: 'Remote VR Testing (2021)',
        content: <div>
          <strong>Researchers:</strong> Sanni Siltanen et al.
          <br/><strong>Context:</strong> Testing collaborative Extended Reality (XR) platform during COVID-19 pandemic.
          <br/><br/>
          <strong>Challenge:</strong> How to test hardware remotely when sanitization is required?
          <br/><br/>
          <strong>Setup:</strong> "DesignSpace" environment tested across 8 countries (Finland, China, USA, etc.).
          <br/><br/>
          <strong>Method:</strong> Hybrid approach - some tests in-person with strict disinfecting, others fully remote using Head-Mounted Displays (HMDs).
        </div>
      }
    ]
  }
];

/* =========================================================================
   PDF 3: EXPERIMENTAL SETUPS & TECHNIQUES
   ========================================================================= */
export const pdf3Data = [
  {
    id: 'root1', 
    label: 'Early Stage Techniques',
    content: <div><strong>Building usability BEFORE coding begins.</strong></div>,
    children: [
      {
        label: 'Ethnographic Research',
        content: <div>
          <p><strong>Qualitative method from anthropology.</strong> Observing users in natural environment ("in situ").</p>
          <strong>Key Characteristics:</strong>
          {bullets([
            'Contextual Observation: Watch users where they actually use the product',
            'Focus: Target user, their tasks, and goals',
            'Setting: Natural environments (office, home, factory)'
          ])}
          <strong>Deliverables:</strong>
          {bullets([
            'Personas: Fictional characters representing user types',
            'Profiles: Demographic data of users',
            'Scenarios: Stories describing user interactions',
            'Task Descriptions: Detailed workflow breakdowns'
          ])}
          <br/>
          <strong>Example: Hospital Management System</strong>
          <br/>Instead of surveys, researcher stands in emergency room observing doctor use tablet while treating patients. Discovers doctor struggles to tap small buttons while wearing latex gloves—detail that would be missed in lab.
        </div>
      },
      {
        label: 'Participatory Design',
        content: <div>
          <p><strong>Co-design:</strong> Bringing users onto the design team.</p>
          <strong>Benefits:</strong>
          {bullets([
            'Creates sense of ownership',
            'Ensures product meets actual needs',
            'Taps into user\'s deep knowledge, skill sets, and emotional reactions',
            'Reveals tacit knowledge users might not articulate in interviews'
          ])}
          <strong>Method:</strong> Collaborative workshops where users, designers, and developers work together on specific design aspects.
        </div>
      },
      {
        label: 'Focus Group Research',
        content: <div>
          <p><strong>Used at early stages</strong> to evaluate preliminary concepts and generate ideas.</p>
          <strong>Purpose:</strong>
          {bullets([
            'Brainstorming with representative users',
            'Proof of Concept: Validate if idea has merit before coding',
            'Generate diverse perspectives quickly'
          ])}
          <strong>Tools Used:</strong> Low-fidelity materials (paper/pencil drawings, storyboards, plastic models).
        </div>
      },
      {
        label: 'Surveys',
        content: <div>
          <p><strong>Quantitative tool</strong> used at initial stage to gather data from large populations.</p>
          <strong>Purpose:</strong> Check preferences of broad user base regarding existing or potential product.
          <br/><br/>
          <strong>Question Types:</strong>
          {bullets([
            'Open-ended: Text fields for free responses',
            'Closed-ended: Multiple choice or Likert scales (1-5 rating)'
          ])}
          <strong>Output:</strong> Quantitative data (statistics, percentages).
        </div>
      },
      {
        label: 'Walkthroughs',
        content: <div>
          <p><strong>Used at prototype stage.</strong> Walking a user (or team member) through specific task flow.</p>
          <strong>Purpose:</strong>
          {bullets([
            'Envision user\'s route through early concept',
            'Develop work guides',
            'Test different perspectives through role-playing'
          ])}
          <strong>Method:</strong> Participants assume specific roles to test various user scenarios.
        </div>
      },
      {
        label: 'Card Sorting',
        content: <div>
          <p><strong>Technique for designing Information Architecture (IA)</strong> and improving "findability" of content.</p>
          <strong>Open Card Sorting:</strong>
          {bullets([
            'Participants given cards with content but no categories',
            'Must group cards and name groups themselves',
            'Reveals user\'s mental model'
          ])}
          <strong>Closed Card Sorting:</strong>
          {bullets([
            'Participants given cards and pre-existing categories',
            'Must sort content into fixed buckets',
            'Tests if terminology is clear'
          ])}
          <br/>
          <strong>Example: E-Commerce Menu Design</strong>
          <br/>Online store has 100 products.
          <br/>• <em>Open Sort:</em> Users given cards like "iPhone," "Charger," "Headphones." One creates pile named "Mobile Accessories," another "Gadgets." Designer uses most common name.
          <br/>• <em>Closed Sort:</em> Users told to put "iPhone" into either "Electronics" or "Communication."
        </div>
      },
      {
        label: 'Paper Prototyping',
        content: <div>
          <p><strong>Low-fidelity method</strong> where interface is drawn on paper.</p>
          <strong>Process:</strong>
          {bullets([
            'Users shown paper interface and asked to perform tasks',
            'Wizard of Oz technique: Expert (human computer) pulls up new paper representing "next screen" based on where user taps',
            'Quick, cheap way to test flows before coding'
          ])}
        </div>
      },
      {
        label: 'Expert/Heuristic Evaluations',
        content: <div>
          <p><strong>Review by expert</strong> rather than end-user.</p>
          <strong>Ideal Evaluator:</strong> Double specialist - expert in both:
          {bullets([
            'Usability (HCI principles)',
            'Specific Domain (e.g., Medical software, Accounting)'
          ])}
          <strong>Method:</strong> Uses "Heuristics" (Rules of Thumb) such as Nielsen's 10 Usability Heuristics to identify problems.
        </div>
      }
    ]
  },
  {
    id: 'root2', 
    label: 'Usability Testing Cycles',
    content: <div><strong>Four types based on product lifecycle stage.</strong></div>,
    children: [
      {
        label: '1. Exploratory/Formative Study',
        content: <div>
          <p><strong>When:</strong> Early in development cycle</p>
          <strong>Objective:</strong> Examine effectiveness of preliminary design/concept. "Formative" because it helps form the design.
          <br/><br/>
          <strong>Focus Areas:</strong>
          {bullets([
            'Does interface support user\'s goals?',
            'Does it communicate intended workflow?',
            'Can user navigate from screen to screen?',
            'Mental Models: How do users conceive the product?',
            'Is this "walk up and use" or does it need a manual?'
          ])}
          <strong>Methodology:</strong>
          {bullets([
            'Horizontal prototypes: Broad overview of features, shallow depth',
            'Vertical prototypes/Walkthroughs: Deep dive into one specific feature',
            'User-oriented questions and discussions'
          ])}
        </div>
      },
      {
        label: '2. Assessment/Summative Test',
        content: <div>
          <p><strong>When:</strong> Early or midway through development (after fundamental design established)</p>
          <strong>Objective:</strong> Expand on exploratory findings by evaluating lower-level operations. Focus on how well users perform full-blown, realistic tasks.
          <br/><br/>
          <strong>Methodology:</strong>
          {bullets([
            'Users perform actual tasks rather than just commenting',
            'Reduced Interaction: Moderator intervenes less than in exploratory tests',
            'Measure actual behavior objectively'
          ])}
          <strong>Data Collected:</strong> Quantitative measures (Time on task, error rates, completion rates).
        </div>
      },
      {
        label: '3. Validation/Verification Test',
        content: <div>
          <p><strong>When:</strong> Late in deployment cycle (near launch)</p>
          <strong>Objective:</strong> Measure usability against established benchmarks. Verify problems found earlier are fixed and no new ones introduced.
          <br/><br/>
          <strong>Methodology:</strong>
          {bullets([
            'Benchmarks identified prior to testing (e.g., "Login must take less than 10 seconds")',
            'Zero Interaction: Moderator acts as silent observer',
            'Strict quantitative data collection to prove system meets requirements'
          ])}
          <strong>Purpose:</strong> Final quality gate before release.
        </div>
      },
      {
        label: '4. Comparison Test',
        content: <div>
          <p><strong>When:</strong> Can be performed at any point in lifecycle (not stage-specific)</p>
          <strong>Objective:</strong> Compare two or more designs (A/B Testing) or compare against a competitor.
          <br/><br/>
          <strong>Purpose:</strong>
          {bullets([
            'Forces design team to challenge conceptions',
            'Participants consider why one design is better than another',
            'Can compare Interface Style A vs B, or Digital App vs Paper Manual'
          ])}
          <br/>
          <strong>Example: Streaming Service Video Player</strong>
          <br/>Service wants to change their video player:
          {bullets([
            'Group A uses old player',
            'Group B uses new player with gesture controls',
            'Team compares which group abandons videos less frequently'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Usability Testing Fundamentals',
    content: <div><strong>Core concepts and methodology for conducting usability tests.</strong></div>,
    children: [
      {
        label: 'Purpose and Goals',
        content: <div>
          <strong>Why conduct usability testing:</strong>
          {bullets([
            'Confirm/Refute Hypothesis: Use formal tests as true experiments',
            'Iterative Improvement: Test cycles expose deficiencies, gradually shaping product',
            'Inform Design: Provide data to back design decisions',
            'Eliminate Frustration: Solve design problems before launch',
            'Improve Profitability: Usable products sell better and require less support'
          ])}
        </div>
      },
      {
        label: 'Classical vs Practical Approach',
        content: <div>
          <strong>Classical Scientific Approach (Academic):</strong>
          {bullets([
            'Formulation of specific hypothesis',
            'Random assignment of participants to conditions',
            'Tight controls to eliminate confounding variables',
            'Use of control groups',
            'Sufficient sample size for statistical significance'
          ])}
          <br/>
          <strong>Practical Approach (Industry):</strong>
          {bullets([
            'Research Questions: Often replaces formal hypothesis (e.g., "Can they find the button?")',
            'Representative Sample: Users matching target demographic (may not be strictly random)',
            'Environment: Representation of actual work environment',
            'Observation: Watching users review or use product',
            'Interviewing: Extensive probing by moderator ("Why did you click that?")',
            'Data Collection: Both quantitative (time, errors) and qualitative (preferences, comments)'
          ])}
        </div>
      },
      {
        label: 'Limitations',
        content: <div>
          <strong>Important Constraints to Consider:</strong>
          {bullets([
            'Artificiality: Testing is always artificial; users may behave differently when watched (Hawthorne Effect)',
            'No Guarantee: Results don\'t prove product works, only that specific testers could use it',
            'Representation: Participants rarely fully represent entire target population',
            'Lab Environment: May not reflect real-world distractions and interruptions'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Follow-up Studies',
    content: <div>
      <p><strong>Post-launch evaluation</strong> to understand long-term usage patterns and identify issues that only emerge over time.</p>
      <strong>Methods:</strong>
      {bullets([
        'Analytics tracking: Monitor actual user behavior in production',
        'Support ticket analysis: Identify common pain points',
        'Long-term user interviews: Understand how product fits into daily routines',
        'A/B testing in production: Compare feature variations with real users'
      ])}
      <strong>Value:</strong> Reveals issues invisible in short-term testing, shows how users appropriate technology in unexpected ways.
    </div>
  }
];

/* =========================================================================
   EXPERIMENTS & RESEARCH FOCUS
   ========================================================================= */
export const experimentsData = [
  {
    id: 'root1',
    label: 'Experiments vs Usability Testing',
    content: <div>
      <strong>Key Distinction:</strong> While usability testing aims to improve a product, experiments aim to validate hypotheses and discover new scientific knowledge.
    </div>,
    children: [
      {
        label: 'Key Components of Experiments',
        content: <div>
          <strong>Essential Elements:</strong>
          {bullets([
            'Hypothesis: A prediction of a relationship',
            'Independent Variable (IV): Manipulated by researcher (e.g., Button Size)',
            'Dependent Variable (DV): Measured outcome (e.g., Time to Click)',
            'Control: Keeping other variables constant',
            'Replication: Ability to repeat and verify results'
          ])}
        </div>
      },
      {
        label: 'Experimental Design Comparison',
        content: <div>
          <strong>Between-Subjects:</strong>
          {bullets([
            'Different participants for each condition',
            '✓ Pros: No learning effect',
            '✗ Cons: High individual variance; requires many participants'
          ])}
          <br/>
          <strong>Within-Subjects:</strong>
          {bullets([
            'Same participants do all conditions',
            '✓ Pros: Fewer participants needed; eliminates individual differences',
            '✗ Cons: Learning/Order effects (requires counterbalancing)'
          ])}
          <br/>
          <strong>Matched (Pairwise):</strong>
          {bullets([
            'Participants matched by criteria (e.g., expertise)',
            'Reduces individual differences but hard to match perfectly'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   PDF 4: MOBILE USER EXPERIENCE & APPLE HIG
   ========================================================================= */
export const pdf4Data = [
  {
    id: 'root1',
    label: 'Mobile User Experience Fundamentals',
    content: <div>
      <strong>Core Concept:</strong> "Mobile" refers to the USER, not the device. The device moves with the user through different contexts, environments, and attention states.
    </div>,
    children: [
      {
        label: 'The Carry Principle',
        content: <div>
          <p><strong>Defines the Personal Communication Device (PCD)</strong> - A mobile phone is not just a small computer; it's an extension of the user.</p>
          <strong>Four Characteristics:</strong>
          {bullets([
            'Personal: Belongs to one person, creates emotional bond. Personally identifiable via accounts, biometric data, phone numbers',
            'Communicative: Primary function is connection. Sends/receives messages, constantly connected to networks',
            'Handheld: Portable and operable with single hand (thumb interaction). Imposes physical constraints on touch targets and screen reachability',
            'Wakable: "Always on" or instantly awakened by user/network (notifications). State of constant readiness'
          ])}
        </div>,
        children: [
          {
            label: 'Design Implications',
            content: <div>
              <strong>Must Consider:</strong>
              {bullets([
                'Form Factor: Size and weight matter significantly',
                'Features: Cameras, sensors, GPS always available',
                'Single Window Operation: Unlike desktop overlapping windows, mobile users focus on one full-screen task at a time (split-screen exists but single-focus dominant)',
                'Proliferation: Apps compete for attention on crowded screen'
              ])}
            </div>
          }
        ]
      },
      {
        label: 'Characteristics of Mobile Users',
        content: <div><strong>Understanding the psychology and environment of mobile users.</strong></div>,
        children: [
          {
            label: '1. Interruptible & Easily Distracted',
            content: <div>
              <p>Mobile usage occurs in <strong>bursts (micro-interactions)</strong> rather than long sessions.</p>
              <strong>Design Implication:</strong> Interfaces must save state automatically. If user looks up to catch a bus, they should resume exactly where they left off without losing data.
            </div>
          },
          {
            label: '2. Available',
            content: <div>
              <p>User is reachable anywhere, anytime.</p>
              <strong>Impact:</strong> Blurs line between work and leisure. Creates expectation of constant accessibility.
            </div>
          },
          {
            label: '3. Sociable',
            content: <div>
              <p>Mobiles facilitate "Groups and Tribes"</p>
              {bullets([
                'Voice Texting: Immediate connection',
                'Extended Online Communities: Social media on the go',
                'Physical/Mobile Hybrids: Using phone to interact with physical world (scanning QR code at restaurant)',
                'Status Symbol: Device itself can be fashion statement or status indicator'
              ])}
            </div>
          },
          {
            label: '4. Contextual',
            content: <div>
              <p><strong>Most Powerful Differentiator:</strong> The device knows where it is and what's happening around it.</p>
              <strong>Sensors Available:</strong> Accelerometers, temperature sensors, fingerprint readers, GPS, proximity sensors, gyroscopes.
              <br/><br/>
              <strong>Intelligent Behavior Examples:</strong>
              {bullets([
                'Calendar app switching phone to vibrate during a meeting',
                'Travel app alerting user to leave early due to traffic (GPS + Traffic Data + Flight Schedule)',
                'Coupon app triggering notification when user walks past specific restaurant'
              ])}
              <br/>
              <strong>Real-World Example: Uber's Contextual Awareness</strong>
              <br/>Uses context extensively: knows location (GPS), time of day (suggesting "Home" or "Work"), real-time traffic data to calculate pricing and ETA. Doesn't ask "Where are you?"—it already knows.
            </div>
          },
          {
            label: '5. Identifiable',
            content: <div>
              <p>Device acts as <strong>digital ID card</strong> (SIM, Apple ID, Google Account).</p>
              <strong>Benefits:</strong> Allows personalized experiences and secure transactions without constant login prompts.
            </div>
          }
        ]
      },
      {
        label: 'Components of Mobile Applications',
        content: <div>
          <p>A mobile application is an <strong>ecosystem</strong>, not just code.</p>
          <strong>Seven Components:</strong>
          {bullets([
            '1. The PCD: Hardware with specific capabilities (battery, screen size)',
            '2. The User: Human element, potentially distracted (riding train, walking, eating)',
            '3. The Platform: OS (iOS/Android) and environment (browser vs native)',
            '4. Output Interfaces: Screen, speakers, haptics (vibration), Bluetooth audio',
            '5. Input Interfaces: Touchscreen, microphone (Siri/Voice), camera, GPS, biometrics',
            '6. Network/Carrier: Infrastructure connecting user to internet',
            '7. Server Infrastructure (Optional): Backend cloud services syncing data'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Apple Human Interface Guidelines (HIG)',
    content: <div>
      <strong>Foundational principles for designing fluid, intuitive iOS apps.</strong>
    </div>,
    children: [
      {
        label: 'Three Core Themes',
        content: <div><strong>The philosophical foundation of iOS design.</strong></div>,
        children: [
          {
            label: '1. Clarity',
            content: <div>
              <p><strong>The interface must be intelligible and precise.</strong></p>
              <strong>Key Principles:</strong>
              {bullets([
                'Legibility: Text readable at every size. Use system fonts (San Francisco) to ensure readability',
                'Icons: Must be precise and lucid',
                'Negative Space: Use white space to let content breathe',
                'Color: Let color simplify UI (e.g., using blue only for interactive elements like links/buttons)'
              ])}
            </div>
          },
          {
            label: '2. Deference',
            content: <div>
              <p><strong>The UI should never compete with content.</strong> The interface is the frame; the content is the artwork.</p>
              <strong>Key Principles:</strong>
              {bullets([
                'Fluidity: UI helps people interact with content but recedes into background',
                'Borderless Buttons: Use context and color (e.g., "Edit" in blue text) rather than heavy button borders',
                'Translucency: Use translucent backgrounds (blur effects) to hint at content behind current view, maintaining context'
              ])}
            </div>
          },
          {
            label: '3. Depth',
            content: <div>
              <p><strong>iOS uses the Z-axis (layers) to communicate hierarchy.</strong></p>
              <strong>Key Principles:</strong>
              {bullets([
                'Visual Layers: Folders appear to float above home screen',
                'Motion/Transitions: Realistic motion imparts vitality',
                'Zooming: Calendar app example - tapping year zooms into month, month into day. Transition explains navigational path intuitively'
              ])}
              <br/>
              <strong>Real-World Example: Control Center Depth</strong>
              <br/>When you swipe down Control Center on iPhone, background blurs. This tells user: "You haven't left your app; you're just looking at a temporary layer above it."
            </div>
          }
        ]
      },
      {
        label: 'Eight Detailed HIG Principles',
        content: <div><strong>Specific operational guidelines for iOS design.</strong></div>,
        children: [
          {
            label: '1-3: Clarity, Deference, Depth',
            content: <div>
              <p>See Core Themes above for detailed explanations.</p>
            </div>
          },
          {
            label: '4. Feedback & Responsiveness',
            content: <div>
              <p><strong>Every action needs a reaction.</strong></p>
              {bullets([
                'Haptics: Small vibrations when task completes',
                'Visuals: Buttons highlighting when pressed',
                'Immediate Response: Never leave user wondering if action registered'
              ])}
            </div>
          },
          {
            label: '5. Direct Manipulation',
            content: <div>
              <p><strong>Users should feel like they're touching the content, not a control.</strong></p>
              <strong>Examples:</strong>
              {bullets([
                'Direct: Pinching a photo to zoom',
                'Indirect: Clicking a "+" button'
              ])}
              <strong>Use Standard Gestures:</strong> Swipe, Drag, Pinch, Tap, Long-press.
            </div>
          },
          {
            label: '6. Accessibility/Adaptability',
            content: <div>
              {bullets([
                'Support Dynamic Type: Users changing font size in settings',
                'Distinct Color Contrast: For visually impaired users',
                'Proper Touch Targets: Minimum 44x44 points',
                'VoiceOver Support: Screen reader compatibility'
              ])}
            </div>
          },
          {
            label: '7. Aesthetic Integrity',
            content: <div>
              <p><strong>The look must match the function.</strong></p>
              {bullets([
                'Banking app: Should look serious and secure',
                'Game: Should look fun and playful',
                'Educational app: Should look approachable and clear'
              ])}
            </div>
          },
          {
            label: '8. Use of Standard Components',
            content: <div>
              <p><strong>Use native iOS pickers, alerts, and navigation bars.</strong></p>
              <strong>Benefits:</strong>
              {bullets([
                'Ensures consistency across apps',
                'Lowers learning curve for users',
                'Builds trust, especially in financial transactions'
              ])}
            </div>
          }
        ]
      },
      {
        label: 'NayaPay Case Study Applications',
        content: <div>
          <p><strong>Applying HIG principles to a Fintech/Banking app.</strong></p>
        </div>,
        children: [
          {
            label: 'Clarity Example',
            content: <div>
              <strong>Analysis:</strong> Home screen clearly separates "Send Money" and "Add Money" with distinct icons.
              <br/><strong>Potential Issue:</strong> If promotional banners too large, they compete with core banking content (violates Deference).
            </div>
          },
          {
            label: 'Direct Manipulation: Gesture Design',
            content: <div>
              <strong>Task:</strong> Design process to add Rs. 10,000 using gestures only (no text).
              <br/><br/>
              <strong>Solution:</strong> Drag coin icon from "Bank" wallet into "NayaPay" wallet. Value set by scroll wheel or vertical slider. Relies on Direct Manipulation rather than typing numbers.
            </div>
          },
          {
            label: 'Aesthetic Integrity: Security',
            content: <div>
              <strong>Task:</strong> Block a misplaced card.
              <br/><br/>
              <strong>Application:</strong> "Freeze Card" switch should be prominent. Card visual should turn grey or "frozen" immediately upon toggling. Visual change reinforces security behavior (Aesthetic Integrity).
            </div>
          },
          {
            label: 'Feedback: Transaction Confirmation',
            content: <div>
              <strong>Task:</strong> Confirm sent transaction of Rs. 3,000.
              <br/><br/>
              <strong>Application:</strong> Even if SMS didn't arrive, app should show distinct "Success" checkmark animation and haptic vibration. Transaction history should instantly update with new balance. Critical Feedback.
            </div>
          },
          {
            label: 'Standard Components: Bill Payment',
            content: <div>
              <strong>Task:</strong> Pay electricity bill.
              <br/><br/>
              <strong>Application:</strong> Use standard iOS Picker to select electricity provider (K-Electric). Use standard Action Sheet to confirm payment. Using standard components builds trust in financial transactions.
            </div>
          },
          {
            label: 'Depth & Clarity: Sending Gift',
            content: <div>
              <strong>Task:</strong> Send wedding gift envelope (Rs. 5000).
              <br/><br/>
              <strong>Application:</strong> Use Depth. When selecting "Send Gift," specialized envelope UI slides up (modal view) over dashboard. Animation of envelope closing and flying off adds delight and confirms action.
            </div>
          },
          {
            label: 'Context: Challan Payment',
            content: <div>
              <strong>Task:</strong> Pay traffic challan.
              <br/><br/>
              <strong>Application:</strong> Clarity vital. Challan ID input must be distinct. App could use camera (Input Interface) to scan barcode on physical challan ticket, saving user from typing errors.
            </div>
          }
        ]
      }
    ]
  }
];

/* =========================================================================
   PDF 5: EMOTIONAL INTERACTION
   ========================================================================= */
export const pdf5Data = [
  {
    id: 'root1',
    label: 'Introduction to Emotional Interaction',
    content: <div>
      <p><strong>Shift from traditional HCI:</strong> Moving beyond usability (efficiency, effectiveness, error reduction) to focus on how interactive systems make people feel.</p>
      <strong>Definition:</strong> Concerned with how we feel and react when interacting with technology. Involves designing systems that elicit specific emotional responses (trust, happiness, motivation) and avoid negative ones (frustration, anxiety).
    </div>,
    children: [
      {
        label: 'Emotions and Behavior',
        content: <div>
          <p><strong>Complex relationship between emotional state and cognitive processing.</strong></p>
          <strong>Negative Emotions (Fear/Anger):</strong>
          {bullets([
            'Cause people to focus narrowly',
            'Body tenses',
            'Tolerance for errors decreases',
            'Users become more critical and impatient'
          ])}
          <br/>
          <strong>Positive Emotions (Happiness/Joy):</strong>
          {bullets([
            'Cause people to relax',
            'Users become more creative',
            'Better at problem-solving',
            'More likely to overlook minor interface glitches'
          ])}
          <br/>
          <strong>Real-World Example: ATM Machine</strong>
          <br/>If ATM user is anxious (fear of losing money) or angry (in a rush), confusing interface causes immediate panic or rage. If user is happy, they might laugh off slow loading screen. Designers must account for user's likely emotional state during critical tasks.
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Three Levels of Design (Don Norman)',
    content: <div>
      <p><strong>Framework connecting emotions to design through three cognitive levels.</strong> Based on Ortony et al. (2005) model.</p>
    </div>,
    children: [
      {
        label: '1. Visceral Design',
        content: <div>
          <p><strong>Pre-conscious level.</strong> Deals with initial impact of product's appearance.</p>
          <strong>Focus:</strong> Look, feel, and sound.
          <br/><strong>Goal:</strong> Make product aesthetically pleasing to trigger positive gut reaction.
          <br/><br/>
          <strong>Key Factor:</strong> "Attractive things work better" - psychological phenomenon where aesthetics mask minor usability issues.
        </div>
      },
      {
        label: '2. Behavioral Design',
        content: <div>
          <p><strong>Deals with use of product and experience of using it.</strong></p>
          <strong>Focus:</strong> Function, performance, and usability.
          <br/><strong>Goal:</strong> Allow user to feel in control and accomplish tasks effectively.
          <br/><br/>
          <strong>Key Factor:</strong> Traditional Usability (Efficiency, Learnability).
        </div>
      },
      {
        label: '3. Reflective Design',
        content: <div>
          <p><strong>Highest cognitive level.</strong> Involves conscious thought, memory, and self-image.</p>
          <strong>Focus:</strong> Meaning, personal value, and cultural message.
          <br/><strong>Goal:</strong> Create product that says something about the user (status symbol) or evokes memories.
          <br/><br/>
          <strong>Key Factor:</strong> Long-term emotional attachment.
          <br/><br/>
          <strong>Real-World Example: Swatch Watch vs Smartwatch</strong>
          {bullets([
            'Visceral: Bright colors and transparent case catch the eye',
            'Behavioral: Tells time accurately and fits wrist (usability)',
            'Reflective: Wearing it signals fun personality or retro fashion sense (meaning)'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Expressive Interfaces',
    content: <div>
      <p><strong>Interfaces use feedback to convey emotional states:</strong> icons, sounds, animations, color palettes.</p>
    </div>,
    children: [
      {
        label: 'Evolution of Expressive Feedback',
        content: <div>
          {bullets([
            '1980s: "Happy Mac" icon indicated successful boot; "Sad Mac" indicated crash. Anthropomorphized the machine',
            'Modern: Abstract but aesthetic indicators (spinning beachball on MacOS, loading skeletons)'
          ])}
        </div>
      },
      {
        label: 'Designing Error Messages',
        content: <div>
          <p><strong>Poorly designed error messages cause frustration.</strong> Ben Shneiderman's guidelines to reduce negative emotional impact:</p>
          {bullets([
            '1. Avoid negative/condemning terms (FATAL, ILLEGAL, INVALID)',
            '2. Avoid UPPERCASE (feels like shouting)',
            '3. Use precise, constructive language rather than vague codes (e.g., "Error 404")',
            '4. Provide context-sensitive help'
          ])}
          <br/>
          <strong>Real-World Example: Lego's 404 Page</strong>
          <br/>Instead of dry "Page Not Found" text, Lego website displays scared Lego figure. Uses humor to diffuse user's frustration, turning negative experience into neutral or positive one.
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Affective Computing (Emotional AI)',
    content: <div>
      <p><strong>Coined by Rosalind Picard (1998):</strong> Study and development of systems that can recognize, interpret, process, and simulate human affects (emotions).</p>
    </div>,
    children: [
      {
        label: 'Emotion Detection Techniques',
        content: <div>
          <strong>Four Main Approaches:</strong>
          {bullets([
            'Facial Coding: Using cameras and AI (e.g., Affdex software) to map facial muscles to emotions (smiling = joy, brow furrow = anger)',
            'Voice Analysis: Analyzing pitch, tone, and volume to detect stress or anger (often used in call centers)',
            'Biometrics: Galvanic Skin Response (GSR) sensors on fingers/palms measure sweat/arousal; heart rate monitors measure stress',
            'Motion Capture: Analyzing body language and gestures (e.g., slouching = boredom/sadness)'
          ])}
        </div>
      },
      {
        label: "Plutchik's Wheel of Emotions",
        content: <div>
          <p><strong>Robert Plutchik classified emotions into 8 basic categories arranged in wheel:</strong></p>
          {bullets(['Joy', 'Trust', 'Fear', 'Surprise', 'Sadness', 'Disgust', 'Anger', 'Anticipation'])}
          <br/>
          <strong>Usage:</strong> Designers use this to create color palettes or "mood boards" that align with specific emotional intensities.
        </div>
      },
      {
        label: 'Applications of Emotional AI',
        content: <div>
          {bullets([
            'Marketing: Analyzing reaction to ads (if user looks disgusted, stop showing ad)',
            'Automotive: Detecting road rage or fatigue in drivers, suggesting break',
            'Health: Detecting signs of depression through speech or typing patterns',
            'Education: Adaptive learning systems detecting frustration, lowering difficulty'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root5',
    label: 'Behavioral Change & Persuasive Tech',
    content: <div>
      <p><strong>Technology designed to nudge users toward "better" behaviors</strong> (Fogg, 2003).</p>
    </div>,
    children: [
      {
        label: 'Nudging',
        content: <div>
          <p><strong>Subtle design choices that alter behavior without forbidding options.</strong></p>
          {bullets([
            'Pop-ups/Reminders: "Time to stand up!" (Apple Watch)',
            'Default Settings: Opt-out organ donation vs Opt-in',
            'Social Proof: Showing how user compares to peers'
          ])}
        </div>
      },
      {
        label: 'Examples of Behavioral Technology',
        content: <div>
          <strong>1. Nintendo's Pocket Pikachu:</strong>
          <br/>Pedometer game. If child walks/jumps, virtual pet is happy. If child is sedentary, pet becomes angry. Uses emotional attachment to drive physical activity.
          <br/><br/>
          <strong>2. The Tidy Street Project:</strong>
          <br/>Sustainable HCI project where street electricity usage was visualized on road surface using chalk. Public display used social pressure and normative influence to reduce energy consumption by 15%.
          <br/><br/>
          <strong>3. Mood Trackers (Daylio/Moodnotes):</strong>
          <br/>Apps allowing users to log feelings. Reflection helps identify triggers for bad moods, improving mental well-being.
        </div>
      }
    ]
  },
  {
    id: 'root6',
    label: 'Anthropomorphism',
    content: <div>
      <p><strong>Attribution of human qualities to inanimate objects.</strong> In HCI, means designing computers, robots, or interfaces that appear to have personality.</p>
    </div>,
    children: [
      {
        label: 'Pros and Cons',
        content: <div>
          <strong>Pros:</strong>
          {bullets([
            'Makes interaction more enjoyable',
            'Reduces anxiety',
            'Helps users trust the system',
            'Works well in educational software (praising student)'
          ])}
          <br/>
          <strong>Cons:</strong>
          {bullets([
            'Can be deceptive',
            'Creates false expectations of intelligence',
            'Can be annoying or "creepy" (The Uncanny Valley)',
            'May infantilize users'
          ])}
        </div>
      },
      {
        label: 'Case Studies',
        content: <div>
          <strong>Microsoft's Clippy (FAILURE):</strong>
          <br/>Intrusive. Interrupted work with obvious suggestions ("It looks like you're writing a letter"), causing frustration.
          <br/><br/>
          <strong>IKEA's Anna (BETTER):</strong>
          <br/>Virtual agent using facial expressions (blinking, smiling). Better received because less intrusive, though still limited.
        </div>
      },
      {
        label: 'Zoomorphism: Virtual Pets & Robots',
        content: <div>
          <p><strong>Sometimes designing technology as an animal is more effective than as human,</strong> as users have lower expectations of intelligence for animals.</p>
          <br/>
          <strong>Aibo (Sony):</strong> Robot dog. Owners developed deep emotional bonds, treating it like living pet.
          <br/><br/>
          <strong>Paro:</strong> Therapeutic robot seal used in care homes. Reduces stress and encourages social interaction among dementia patients.
          <br/><br/>
          <strong>Ethical Dilemma: Robots in Care</strong>
          <br/><em>Is it ethical for elderly to form emotional attachments to robots?</em>
          {bullets([
            'Argument For: Provides comfort, reduces loneliness, motivates patients when human staff unavailable',
            'Argument Against: "Deceptive" and potentially demeaning to substitute human care with machine that cannot truly return affection'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   PDF 6: ADVANCED HCI - UBICOMP & AR/VR
   ========================================================================= */
export const pdf6Data = [
  // TREE 1: UBIQUITOUS COMPUTING
  {
    id: 'root1',
    label: 'Ubiquitous Computing (Ubicomp)',
    content: <div>
      <p><strong>Coined by Mark Weiser (Xerox PARC, 1990s).</strong></p>
      <em>"The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life."</em>
    </div>,
    children: [
      {
        label: 'Core Philosophy',
        content: <div>
          <p>Moving away from the "box on a desk". Computing should be:</p>
          {bullets([
            'Implicit: You perform a task, computer assists invisibly.',
            'Perceptual: System is context-aware (senses environment).',
            'Embedded: Woven into the physical world.'
          ])}
        </div>
      },
      {
        label: "Weiser's Scale of Devices",
        content: <div>Three scales based on physical objects:</div>,
        children: [
          {
            label: '1. The Inch (Tabs)',
            content: <div>
              <strong>Concept:</strong> Pocket-sized.
              <br/><strong>Modern:</strong> Phones, Watches, Smart Thermostats (IoT).
              <br/><strong>Usage:</strong> Personal, carried everywhere.
            </div>
          },
          {
            label: '2. The Foot (Pads)',
            content: <div>
              <strong>Concept:</strong> Slate/Paper-sized.
              <br/><strong>Modern:</strong> Tablets, Surface, Home Hubs.
              <br/><strong>Usage:</strong> Shared or left in specific locations (e.g., Kitchen).
            </div>
          },
          {
            label: '3. The Yard (Boards)',
            content: <div>
              <strong>Concept:</strong> Whiteboard-sized.
              <br/><strong>Modern:</strong> SmartBoards, Public Displays, Smart TVs.
              <br/><strong>Usage:</strong> Collaborative, shared resources.
            </div>
          }
        ]
      },
      {
        label: 'Interaction Paradigms',
        content: <div>How we interact with invisible computers.</div>,
        children: [
            {
                label: 'Implicit Input',
                content: <div>
                    <strong>Sensor-based:</strong> GPS, Light, Accelerometers.
                    <br/><strong>Goal:</strong> System knows "Where" and "Who" without typing.
                    <br/><em>Challenge: Ambiguity (e.g., Siri misunderstanding).</em>
                </div>
            },
            {
                label: 'Ambient Output',
                content: <div>
                    <strong>Peripheral Attention:</strong> Info signals that don't demand full focus.
                    <br/><strong>Ex: The Dangling String.</strong> Spins when network traffic is high, sits still when low. Workers know status via peripheral vision.
                </div>
            }
        ]
      },
      {
        label: 'Case Studies',
        content: <div>Early experiments in Ubicomp.</div>,
        children: [
            { label: 'Ambient Wood', content: <div><strong>Forest + Electronics.</strong><br/>Users explore nature with tools like "The Periscope" (shows invisible bio-data) and GPS-triggered sounds.</div>},
            { label: 'City (Shared Exp)', content: <div><strong>Mixed Reality Museum.</strong><br/>Visitors in-person can talk/see avatars of visitors from VR/Web. Shared experience across locations.</div>}
        ]
      }
    ]
  },

  // TREE 2: AR / VR & VISUALIZATION
  {
    id: 'root2',
    label: 'AR vs. VR',
    content: <div>Two approaches to advanced reality.</div>,
    children: [
        {
            label: 'Virtual Reality (VR)',
            content: <div>
                <strong>Total Replacement</strong> of physical world with simulation.
                <br/><strong>Goal:</strong> Immersion.
                <br/><strong>Tech:</strong> HMDs (Oculus), DataGloves, CAVE systems (Projected walls).
            </div>
        },
        {
            label: 'Augmented Reality (AR)',
            content: <div>
                <strong>Superimposition</strong> of digital info onto real world.
                <br/><strong>Tech:</strong> HoloLens, Pokemon Go, HUDs.
                <br/><strong>Key Challenge: Registration.</strong> Aligning virtual arrows exactly with real screws (e.g., in maintenance).
            </div>
        },
        {
            label: '3D Data Viz',
            content: <div>Using 3D space for complex hierarchies.</div>,
            children: [
                { label: 'Cone Trees', content: <div>(Xerox) 3D rotating cone for org charts. Saves horizontal space.</div>},
                { label: 'Perspective Wall', content: <div>Bends a linear timeline. Center is detailed (focus), sides are compressed (context).</div>},
                { label: 'Virtual Wind Tunnel', content: <div>Visualizing invisible airflow with virtual "smoke" streams.</div>}
            ]
        }
    ]
  },

  // TREE 3: EMOTIONAL INTERACTION
  {
    id: 'root3',
    label: 'Emotional Interaction',
    content: <div>Systems that sense, interpret, or respond to affect.</div>,
    children: [
        {
            label: 'Definitions',
            content: <div>
                <strong>Emotion:</strong> Short, High intensity, Specific cause (Anger).
                <br/><strong>Feeling:</strong> Conscious mental reaction.
                <br/><strong>Mood:</strong> Long duration, Lower intensity, Unclear cause.
            </div>
        },
        {
            label: '2024-2025 Trends',
            content: <div>The 6 key shifts in the field.</div>,
            children: [
                { 
                    label: 'Culture & Ethics', 
                    content: <div>
                        <strong>1. Culture-Aware:</strong> Emotions aren't universal. AI must use context (Affective-CARA).
                        <br/><strong>3. Ethics (R-CAGE):</strong> AI shouldn't manipulate users. Must control Tone, Pacing, Intensity.
                    </div>
                },
                { 
                    label: 'Support & Companions', 
                    content: <div>
                        <strong>2. Support vs Regulation:</strong> Don't "fix" the user ("Calm down!"). Ask "Do you want a break?" (Agency).
                        <br/><strong>4. Companions:</strong> AR/AI to combat loneliness (e.g., Livia for elderly).
                    </div>
                },
                { 
                    label: 'Tech & Sensing', 
                    content: <div>
                        <strong>5. Immersive Empathy:</strong> Using VR to "walk in shoes". Risk of trauma.
                        <br/><strong>6. Affective Sensing:</strong> Moving beyond face detection. Using Heart Rate + Typing Speed (Multimodal).
                    </div>
                }
            ]
        },
        {
            label: 'Design Implications',
            content: <div>
                {bullets([
                    'Agency: Respect right to feel. Do not force happiness.',
                    'Transparency: User must know when they are sensed.',
                    'Cultural Sensitivity: Adapt avatars and colors to culture.'
                ])}
            </div>
        }
    ]
  }
];