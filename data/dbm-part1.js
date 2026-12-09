// =========================================================================
// LUISS Study Hub — Digital Business Management (Part 1: IDs 1–175)
// =========================================================================
const QUESTIONS = [
            // TOPIC 1: BUSINESS ETHICS & CDR (IDs 1–45)
            {
                id: 1,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "An e-commerce platform partners exclusively with zero-emission delivery fleets and tracks verified carbon reductions to advance UN SDG 13. Which ethical perspective does this initiative best exemplify?",
                options: [
                    "Ethics in digital business through minimum statutory compliance",
                    "Digital business for ethics through proactive societal value",
                    "Situational relativism guided by local competitor benchmarks",
                    "Deontological duty focused strictly on quarterly shareholder yield"
                ],
                answer: 1,
                explanation: "'Digital business for ethics' occurs when a firm leverages digital platforms and strategic partnerships proactively to advance societal and environmental goals such as UN SDG 13."
            },
            {
                id: 2,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "How does 'Ethics in digital business' fundamentally differ from 'Digital business for ethics' within corporate governance?",
                options: [
                    "The former eliminates commercial profit targets while the latter maximizes dividend payouts",
                    "The former applies exclusively to hardware vendors while the latter governs software platforms",
                    "The former mitigates harms from digital operations while the latter uses tech for social good",
                    "The former relies entirely on automated compliance while the latter requires board oversight"
                ],
                answer: 2,
                explanation: "'Ethics in digital business' addresses moral issues arising from internal digital operations (privacy, bias, worker tracking), whereas 'Digital business for ethics' leverages technology to solve external societal problems."
            },
            {
                id: 3,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A pharmaceutical firm acquires sole rights to a life-saving toxoplasmosis drug and raises its price by 5000% within existing pricing laws. Which ethical lens best explains why critics condemn this act?",
                options: [
                    "Deontological ethics because the firm breached statutory price ceiling regulations",
                    "Situationalist ethics because pricing decisions depend solely on regional tax rates",
                    "Utilitarian ethics because the action inflicts severe net harm on vulnerable patients",
                    "Relational ethics because the firm published transparent quarterly earnings reports"
                ],
                answer: 2,
                explanation: "Utilitarianism evaluates acts by their net consequences; even when legally permissible, raising the price of an essential medicine by 5000% creates massive net harm for vulnerable patients."
            },
            {
                id: 4,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Why do digital business ethicists emphasize the distinction between legal compliance and ethical conduct in fast-moving tech markets?",
                options: [
                    "Digital statutes always impose stricter moral standards than professional industry codes",
                    "Ethical principles are legally enforceable in international courts before laws pass",
                    "Regulatory compliance departments resolve moral dilemmas through routine software audits",
                    "Legislation frequently lags behind technological capabilities leaving harmful gray zones"
                ],
                answer: 3,
                explanation: "Because digital innovation outpaces legislation ('regulatory lag'), corporate behavior can be strictly legal while remaining deeply unethical."
            },
            {
                id: 5,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A fulfillment warehouse enforces strict physical agility and lifting thresholds that disproportionately exclude older and female applicants. Under employment ethics and law, how can the firm justify this standard?",
                options: [
                    "By invoking the business necessity rule tied to essential job performance",
                    "By demonstrating a utilitarian cost reduction in quarterly labor budgets",
                    "By publishing greenwashing disclosures in its annual sustainability report",
                    "By citing algorithmic productivity benchmarks from automated warehouses"
                ],
                answer: 0,
                explanation: "Under the Business Necessity Rule, an employment requirement with a disparate impact is justifiable only if it is demonstrably essential to safe and effective performance of the specific role."
            },
            {
                id: 6,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A social media company installs monitoring software on remote employees' computers to log mouse movements, keystrokes, idle seconds, and webcam attention scores. Which ethical perspective primarily critiques this practice?",
                options: [
                    "Digital business for ethics aimed at advancing UN Sustainable Development Goals",
                    "Ethics in digital business concerning employee well-being and workplace autonomy",
                    "Act utilitarianism focused exclusively on maximizing quarterly shareholder output",
                    "Moral relativism determined by surveillance norms in competing software firms"
                ],
                answer: 1,
                explanation: "Invasive employee surveillance directly implicates 'Ethics in digital business,' which focuses on conducting internal digital operations responsibly with respect for worker privacy, trust, and well-being."
            },
            {
                id: 7,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "When evaluating an e-commerce giant's rapid AI deployment that boosts consumer convenience while causing worker displacement and carbon emissions, how does a 'Situationalist' approach differ from a 'Universalist' approach?",
                options: [
                    "Situationalism bans all automation unconditionally while universalism prioritizes short-term profit margins",
                    "Situationalism relies strictly on statutory fines while universalism ignores employee privacy and autonomy",
                    "Situationalism weighs contextual safeguards like worker retraining while universalism applies fixed moral duties",
                    "Situationalism rejects stakeholder analysis while universalism evaluates outcomes solely by quarterly GDP"
                ],
                answer: 2,
                explanation: "Universalist ethics applies inviolable moral principles (such as privacy and non-exploitation) to everyone, whereas Situationalist ethics evaluates the specific context—such as whether retraining and safety nets exist for displaced workers."
            },
            {
                id: 8,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "A digital news outlet lets users subscribe online in two clicks, but requires them to call a weekday telephone line and mail a signed cancellation letter. Which dark pattern is deployed here?",
                options: [
                    "Confirmshaming designed to trigger emotional guilt during checkout",
                    "Sneak-into-basket manipulation adding unrequested warranty charges",
                    "Disguised advertising mimicking editorial article recommendations",
                    "Roach Motel design that makes entry effortless but exit obstructed"
                ],
                answer: 3,
                explanation: "A 'Roach Motel' dark pattern makes it effortless for users to enter a subscription or service while erecting deliberate friction and barriers to cancel."
            },
            {
                id: 9,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "A wellness app displays a pop-up prompt where the opt-out link reads 'No thanks, I prefer feeling sluggish and ignoring my health.' Which deceptive UX tactic is being used?",
                options: [
                    "Confirmshaming using guilt-inducing opt-out copy",
                    "Roach Motel subscription retention architecture",
                    "Forced continuity billing after a free trial ends",
                    "Privacy Zuckering via buried default sharing toggles"
                ],
                answer: 0,
                explanation: "Confirmshaming uses manipulative, guilt-inducing, or belittling language on the decline option to pressure users into complying."
            },
            {
                id: 10,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A cloud note-taking app harvests users' precise GPS location, contact lists, and Wi-Fi SSIDs despite needing only an email address to sync notes. Which core data privacy principle is breached?",
                options: [
                    "Algorithmic explainability across third-party ad exchanges",
                    "Data minimization limiting collection to stated necessities",
                    "Storage limitation requiring permanent archival of user logs",
                    "Data portability enabling cross-platform account migration"
                ],
                answer: 1,
                explanation: "Data minimization mandates that organizations collect only personal data that is strictly necessary for the specific, legitimate purpose stated to the user."
            },
            {
                id: 11,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "In Shoshana Zuboff's analysis of surveillance capitalism, what is the core economic mechanism behind the phrase 'if the service is free, the user is the product'?",
                options: [
                    "Free platforms subsidize server infrastructure via voluntary user tips",
                    "Open-source foundations fund free apps without commercial incentives",
                    "Behavioral surplus data is extracted and sold in prediction markets",
                    "Advertising revenues are shared directly with active platform users"
                ],
                answer: 2,
                explanation: "Surveillance capitalism claims human experience as raw material, extracting 'behavioral surplus' beyond what is needed for service improvement to trade in behavioral futures markets."
            },
            {
                id: 12,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A bank trains a credit-scoring neural network on historical loan records that underfunded minority districts. Even after removing race as an input feature, the model rejects minority applicants at higher rates. Why?",
                options: [
                    "Unsupervised clustering removes all statistical correlations in datasets",
                    "Data minimization prevents the algorithm from evaluating applicant income",
                    "Deontological constraints force the model to equalize approval quotas",
                    "Proxy variables like postal codes encode historical bias in training data"
                ],
                answer: 3,
                explanation: "Removing protected attributes does not eliminate bias when correlated proxy variables (such as ZIP codes or transaction patterns) mirror historical discrimination."
            },
            {
                id: 13,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Why does 'algorithmic opacity' (the black-box problem) create severe governance risks in high-stakes domains like healthcare triage or credit underwriting?",
                options: [
                    "Stakeholders cannot audit model logic or contest unfair automated outcomes",
                    "Black-box models require significantly less training data than linear rules",
                    "Opaque algorithms strip sensitive personal attributes prior to inference",
                    "Privacy statutes prohibit organizations from logging automated predictions"
                ],
                answer: 0,
                explanation: "When complex deep-learning models lack explainability, neither affected citizens nor external auditors can inspect decision reasoning or challenge discriminatory errors."
            },
            {
                id: 14,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A dominant online marketplace mines third-party merchant sales data to launch private-label replicas and ranks its own listings above higher-rated independent sellers. Which platform issue does this illustrate?",
                options: [
                    "Frugal innovation tailored to price-sensitive emerging segments",
                    "Anti-competitive platform self-preferencing and dual-role conflict",
                    "Open innovation ecosystem sharing to expand complementor margins",
                    "Circular economy resource recovery across fulfillment partners"
                ],
                answer: 1,
                explanation: "Platform self-preferencing occurs when a gatekeeper exploits its dual role as marketplace operator and rival seller to favor its own products in search and ranking."
            },
            {
                id: 15,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "How does Corporate Digital Responsibility (CDR) extend beyond traditional Corporate Social Responsibility (CSR)?",
                options: [
                    "CDR replaces environmental sustainability goals with purely financial targets",
                    "CDR applies exclusively to public agencies regulating telecommunications",
                    "CDR governs ethical creation and deployment of data, algorithms, and tech",
                    "CDR substitutes stakeholder dialogue with automated compliance checklists"
                ],
                answer: 2,
                explanation: "Corporate Digital Responsibility (CDR) specifically addresses the social, economic, technological, and ecological impacts of digital technologies, data, and AI."
            },
            {
                id: 16,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A gig-economy delivery app uses automated management to deactivate couriers whose drop-off speeds fall during severe storms, providing no human review channel. Which ethical principle is primarily violated?",
                options: [
                    "Low-end disruptive efficiency through frictionless worker onboarding",
                    "Utilitarian cost minimization via real-time dynamic surge pricing",
                    "Open innovation co-creation with independent logistics contractors",
                    "Procedural fairness and human agency in automated labor control"
                ],
                answer: 3,
                explanation: "Automated termination without contextual awareness, transparency, or human recourse violates procedural justice and human dignity at work."
            },
            {
                id: 17,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "What distinguishes genuine 'informed consent' under modern privacy standards from legacy 'notice-and-consent' practices?",
                options: [
                    "Granular, freely given, specific, and easily revocable permission",
                    "Pre-ticked consent boxes bundled inside lengthy terms of service",
                    "Implied agreement triggered merely by browsing a website homepage",
                    "One-time lifetime authorization covering undisclosed data brokers"
                ],
                answer: 0,
                explanation: "Genuine informed consent requires plain-language disclosure and an unambiguous, specific, freely given choice that is as easy to withdraw as to grant."
            },
            {
                id: 18,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A cloud provider advertises its generative AI cluster as 'carbon neutral' via low-cost forestry offsets while quadrupling local water draw and diesel backup emissions at its data centers. Which critique applies?",
                options: [
                    "Circular economy closed-loop manufacturing of data center server racks",
                    "Greenwashing that obscures the physical environmental footprint of compute",
                    "Business necessity justification for high-availability cloud infrastructure",
                    "Frugal innovation reducing energy intensity per model inference query"
                ],
                answer: 1,
                explanation: "Digital infrastructure consumes immense electricity and water; relying on questionable offsets while expanding direct resource depletion constitutes greenwashing."
            },
            {
                id: 19,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "In digital ethics scholarship, what does the 'second-level digital divide' refer to beyond basic internet connectivity?",
                options: [
                    "Differences in fiber-optic cable manufacturing speeds across regions",
                    "The retail price gap between flagship phones and entry-level devices",
                    "Disparities in digital literacy, skills, and value-creating usage",
                    "Corporate firewalls separating internal intranets from public portals"
                ],
                answer: 2,
                explanation: "While the first-level divide concerns physical access to devices and internet connectivity, the second-level divide concerns unequal digital skills and capacity to benefit from technology."
            },
            {
                id: 20,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A fintech CEO refuses to sell customer transaction logs to third-party insurers—despite it being legal and lucrative—arguing that betraying client trust violates a moral duty regardless of profit. Which ethical lens guides this?",
                options: [
                    "Act utilitarianism focused solely on maximizing aggregate company profit",
                    "Situational relativism determined by rival fintech industry practices",
                    "Social Darwinism prioritizing short-term market share expansion",
                    "Deontological ethics grounded in universal duties and human dignity"
                ],
                answer: 3,
                explanation: "Deontological (Kantian) ethics holds that actions are intrinsically right or wrong based on moral duties and respect for persons, independent of financial consequences."
            },
            {
                id: 21,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "During online checkout, an airline booking portal automatically inserts a €19 'baggage protection fee' into the shopping cart via a hidden pre-selected checkbox. Which dark pattern is this?",
                options: [
                    "Sneak-into-basket manipulation inserting unrequested fees",
                    "Confirmshaming language mocking budget-conscious travelers",
                    "Bait-and-switch pricing advertising sold-out flight seats",
                    "Social proof fabrication using fake scarcity countdowns"
                ],
                answer: 0,
                explanation: "Sneak-into-basket occurs when a site slips extra items or fees into a user's cart without explicit consent, typically via pre-checked toggles."
            },
            {
                id: 22,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A social platform's recommender system boosts emotionally polarizing outrage content because it extends user session duration and ad impressions. Which ethical tension does this exemplify?",
                options: [
                    "Closed innovation secrecy versus open-source software licensing",
                    "Engagement-driven monetization versus social cohesion and well-being",
                    "Low-end market disruption versus sustaining hardware engineering",
                    "Data minimization compliance versus cloud storage scalability"
                ],
                answer: 1,
                explanation: "Attention-economy algorithms optimized purely for engagement often amplify divisive or harmful content, creating a direct conflict between ad revenue and societal well-being."
            },
            {
                id: 23,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "What does 'Virtue Ethics' prioritize when evaluating the conduct of digital business leaders?",
                options: [
                    "Mathematical calculation of net utility across financial balance sheets",
                    "Mechanical adherence to minimum statutory compliance checklists",
                    "Moral character, integrity, and practical wisdom of decision-makers",
                    "Delegation of moral judgment to automated smart-contract protocols"
                ],
                answer: 2,
                explanation: "Virtue ethics centers on the moral character and habitual virtues (such as honesty, fairness, and integrity) of leaders rather than purely rules or consequences."
            },
            {
                id: 24,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A supermarket chain installs biometric facial-recognition cameras at entrances to profile shoppers' moods and demographics without clear signage or opt-out controls. Which CDR principle is breached?",
                options: [
                    "Frugal engineering aimed at lowering retail store operating costs",
                    "Agile iterative prototyping in physical retail store environments",
                    "Cross-functional alignment between store marketing and logistics",
                    "Respect for human autonomy, privacy, and transparent data governance"
                ],
                answer: 3,
                explanation: "Covert biometric profiling strips individuals of informed consent, autonomy, and privacy, directly breaching core Corporate Digital Responsibility standards."
            },
            {
                id: 25,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Why is 'e-waste' (WEEE) treated as a major ethical concern in digital business strategy?",
                options: [
                    "Planned obsolescence and rapid device turnover create toxic waste",
                    "Cloud computing eliminates physical servers in enterprise IT networks",
                    "Digital software updates permanently disable older Wi-Fi routers",
                    "Data centers occupy agricultural land needed for urban housing"
                ],
                answer: 0,
                explanation: "Short hardware replacement cycles and non-repairable designs fuel global electronic waste (WEEE), often exported to developing regions with severe health and ecological harms."
            },
            {
                id: 26,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A ride-hailing app deploys personalized dynamic pricing that charges higher fares when a user's smartphone battery drops below 10%, inferring higher urgency. Which ethical issue does this raise?",
                options: [
                    "Transparent surge pricing reflecting real-time highway congestion",
                    "Exploitative price discrimination targeting consumer vulnerability",
                    "Utilitarian cross-subsidization of low-income rural commuters",
                    "Open-market arbitrage driven by independent driver fare bidding"
                ],
                answer: 1,
                explanation: "Using device telemetry to infer user desperation and extract maximum willingness-to-pay constitutes exploitative algorithmic price discrimination."
            },
            {
                id: 27,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "In digital governance, what is meant by the term 'ethics washing'?",
                options: [
                    "Auditing machine learning datasets to remove biased proxy features",
                    "Encrypting customer payment records with end-to-end key protocols",
                    "Publishing superficial AI pledges while avoiding binding accountability",
                    "Designing accessible interfaces for visually impaired web users"
                ],
                answer: 2,
                explanation: "Ethics washing occurs when firms promote non-binding ethical charters or advisory boards for public relations while resisting substantive regulation or operational reform."
            },
            {
                id: 28,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A tech firm claims its content moderation AI is objective, yet trains the model primarily on North American English posts, causing high false-positive bans in regional dialects. What bias is this?",
                options: [
                    "Confirmation bias triggered by user-selected privacy toggles",
                    "Survivorship bias resulting from regional cloud server outages",
                    "Anchoring bias embedded in quarterly financial forecasts",
                    "Representation and sampling bias in the training data corpus"
                ],
                answer: 3,
                explanation: "Representation bias arises when training datasets under-represent specific languages, regions, or populations, degrading model fairness and accuracy for those groups."
            },
            {
                id: 29,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Which ethical framework evaluates business choices primarily through the quality of care, trust, and mutual responsibility among interconnected stakeholders?",
                options: [
                    "Relational ethics",
                    "Libertarian egoism",
                    "Act utilitarianism",
                    "Legal positivism"
                ],
                answer: 0,
                explanation: "Relational ethics centers on care, empathy, trust, and mutual responsibility within the network of relationships connecting an organization to its stakeholders."
            },
            {
                id: 30,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "An edtech vendor offers free classroom apps to schools while secretly building longitudinal behavioral profiles of minors to sell to marketers at age 18. Why is this unethical despite a 40-page clickwrap agreement?",
                options: [
                    "Public schools are legally barred from adopting cloud software tools",
                    "Buried terms cannot legitimize covert profiling of vulnerable minors",
                    "Free software tiers violate antitrust predatory pricing statutes",
                    "Behavioral profiling algorithms lack accuracy for adolescent users"
                ],
                answer: 1,
                explanation: "Formalistic clickwrap consent buried in lengthy legal text cannot excuse covert surveillance and commercial exploitation of children."
            },
            {
                id: 31,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "What does 'human-in-the-loop' governance require in automated enterprise decision systems?",
                options: [
                    "Replacing automated classifiers with manual data entry clerks",
                    "Allowing AI models to update corporate compliance rules autonomously",
                    "Meaningful human oversight and power to override model outputs",
                    "Restricting human reviewers from viewing model confidence scores"
                ],
                answer: 2,
                explanation: "Human-in-the-loop ensures qualified humans retain oversight, contextual judgment, and intervention authority over consequential algorithmic decisions."
            },
            {
                id: 32,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A search portal styles sponsored advertisements identically to organic results, using a tiny low-contrast 'Ad' tag that blends into the background. Which dark pattern is this?",
                options: [
                    "Roach Motel barriers obstructing subscription cancellation steps",
                    "Forced continuity trials billing users without advance notice",
                    "Friend spam harvesting contacts from user email address books",
                    "Disguised ads designed to trick users into clicking paid links"
                ],
                answer: 3,
                explanation: "Disguised ads deliberately mimic organic content or navigation controls so users click advertisements believing they are organic results."
            },
            {
                id: 33,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "How does 'privacy by design' differ from reactive data-protection compliance?",
                options: [
                    "It embeds privacy safeguards into architecture from initial design",
                    "It publishes a legal disclaimer banner after a data breach occurs",
                    "It transfers customer database security to third-party ad networks",
                    "It archives user consent logs after software exits beta testing"
                ],
                answer: 0,
                explanation: "Privacy by design integrates data minimization, encryption, and user controls proactively into the engineering lifecycle rather than bolting them on afterward."
            },
            {
                id: 34,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "An HR platform screens recorded video interviews using facial-expression analysis to score candidates' 'enthusiasm' and 'cultural fit.' Why do ethicists warn against emotion-recognition AI in hiring?",
                options: [
                    "It violates copyright statutes by analyzing public facial movements",
                    "It lacks scientific validity and penalizes neurodivergent candidates",
                    "It slows recruitment workflows by requiring live panel interviews",
                    "It forces applicants to upload biometric voiceprints alongside CVs"
                ],
                answer: 1,
                explanation: "Automated emotion recognition rests on contested pseudoscientific assumptions and systematically discriminates against neurodivergent individuals and diverse cultural expressions."
            },
            {
                id: 35,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Within Corporate Digital Responsibility, what is the core objective of 'digital inclusion'?",
                options: [
                    "Mandating high-speed fiber subscriptions for all urban households",
                    "Consolidating public services onto a single proprietary mobile portal",
                    "Ensuring digital services are accessible and usable across diverse groups",
                    "Restricting software beta programs to verified corporate shareholders"
                ],
                answer: 2,
                explanation: "Digital inclusion ensures that digital products and services are accessible, affordable, and usable regardless of age, disability, income, or geography."
            },
            {
                id: 36,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A fitness wearable firm updates its terms to share step-count data with corporate insurers by default, hiding the 'opt-out' toggle five menus deep. Which cognitive bias is exploited?",
                options: [
                    "Gambler's fallacy regarding daily activity streak probabilities",
                    "Sunk cost fallacy tied to the initial retail price of the device",
                    "Dunning-Kruger effect in personal health risk self-assessment",
                    "Status quo and default bias keeping users on pre-selected options"
                ],
                answer: 3,
                explanation: "Because users rarely alter default settings (status quo/default bias), burying opt-out controls maximizes data extraction while preserving an illusion of choice."
            },
            {
                id: 37,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Which initiative best exemplifies 'Digital business for ethics' in retail banking?",
                options: [
                    "A banking app tracking purchase carbon footprints and funding reforestation",
                    "A quantitative trading desk exploiting microsecond fiber latency gaps",
                    "A traditional bank scanning paper mortgage deeds into PDF archives",
                    "An online lender using pre-ticked boxes to sell payment insurance"
                ],
                answer: 0,
                explanation: "Using digital banking tools to empower consumers to measure and offset environmental impact exemplifies 'Digital business for ethics'."
            },
            {
                id: 38,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "Why does data-broker aggregation create acute privacy risks even when each individual dataset (e.g., weather app location, loyalty card scans, browser cookies) appears harmless alone?",
                options: [
                    "Combining datasets corrupts relational database primary index keys",
                    "Cross-referencing datasets enables mosaic inference of sensitive traits",
                    "Data brokers must publish aggregated records in public registries",
                    "Merging datasets lowers their commercial value to ad-tech bidders"
                ],
                answer: 1,
                explanation: "Through the 'mosaic effect,' linking seemingly benign data points allows brokers to infer highly sensitive attributes such as medical conditions, political beliefs, or financial distress."
            },
            {
                id: 39,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "What is the primary purpose of conducting an 'Algorithmic Impact Assessment' (AIA) before live deployment?",
                options: [
                    "Maximizing server throughput to lower cloud GPU electricity bills",
                    "Patenting proprietary neural network weights against rival copying",
                    "Evaluating potential bias, safety, and rights harms before launch",
                    "Reducing post-launch customer support staffing requirements"
                ],
                answer: 2,
                explanation: "An Algorithmic Impact Assessment systematically examines fairness, privacy, safety, and societal risks before an automated system affects real people."
            },
            {
                id: 40,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A video platform deploys 'infinite scroll' and auto-play queues engineered to bypass natural stopping cues, causing chronic sleep loss among teens. Which ethical concept best frames this critique?",
                options: [
                    "Low-end disruptive innovation targeting price-sensitive households",
                    "Open-source collaborative governance of recommendation algorithms",
                    "Deontological transparency in monthly subscription billing cycles",
                    "Persuasive technology and ethical responsibility for addictive UX"
                ],
                answer: 3,
                explanation: "Persuasive design that deliberately overrides user self-regulation to maximize screen time raises serious ethical questions about digital well-being and manipulative UX."
            },
            {
                id: 41,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "When an executive tests a policy by asking, 'Could our industry function if every firm adopted this exact rule universally?', which ethical principle is being applied?",
                options: [
                    "Kant's categorical imperative and universalizability test",
                    "Bentham's hedonic calculus of aggregate pleasure",
                    "Friedman's shareholder profit maximization doctrine",
                    "Porter's five-forces competitive rivalry framework"
                ],
                answer: 0,
                explanation: "Kant's categorical imperative evaluates whether the maxim behind an action could consistently become a universal law without self-contradiction."
            },
            {
                id: 42,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A courier platform's AI routing cuts fuel emissions by 18% (helping the climate), but forces drivers to skip legally mandated rest breaks to meet automated schedules. How would a Deontologist judge this?",
                options: [
                    "Ethical because net climate gains outweigh temporary driver fatigue",
                    "Unethical because treating workers merely as tools violates dignity",
                    "Ethical because algorithmic routing optimizes fleet fuel efficiency",
                    "Neutral because software schedules operate without human malice"
                ],
                answer: 1,
                explanation: "Deontology forbids treating human beings merely as means to an end—even a beneficial end like emissions reduction—when doing so violates their fundamental dignity and rights."
            },
            {
                id: 43,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "What does 'data sovereignty' establish in cross-border digital business operations?",
                options: [
                    "Individual users hold exclusive copyright over public web searches",
                    "Cloud providers are exempt from corporate taxes in foreign regions",
                    "Digital data is governed by the laws of the country where it resides",
                    "Algorithms operate across borders under home-country privacy rules"
                ],
                answer: 2,
                explanation: "Data sovereignty establishes that data collected or stored within a nation is subject to that jurisdiction's legal and regulatory regime."
            },
            {
                id: 44,
                topic: "Business Ethics & CDR",
                difficulty: "Hard",
                question: "A digital platform in India uses culturally tailored comics, infographics, and community forums to overcome stigma around menstrual hygiene, advancing UN SDGs 3 and 5. Which strategic concept does this illustrate?",
                options: [
                    "Ethics in digital business restricting internal employee surveillance",
                    "Closed architectural innovation protecting proprietary medical devices",
                    "Low-end disruptive pricing undercutting urban hospital chains",
                    "Digital business for ethics leveraging rapid rural internet adoption"
                ],
                answer: 3,
                explanation: "Platforms like Menstrupedia exemplify 'Digital business for ethics'—leveraging expanding digital access in rural areas to advance UN SDG 3 (Health) and SDG 5 (Gender Equality)."
            },
            {
                id: 45,
                topic: "Business Ethics & CDR",
                difficulty: "Medium",
                question: "Why is the 'Right to Explanation' vital for accountability in AI-driven credit and insurance decisions?",
                options: [
                    "It lets applicants inspect automated logic and challenge unfair errors",
                    "It forces lenders to publish proprietary source code in public filings",
                    "It guarantees automatic loan approval for first-time credit applicants",
                    "It eliminates the requirement to verify applicant identity documents"
                ],
                answer: 0,
                explanation: "The right to explanation ensures individuals receive meaningful insight into the logic behind automated decisions affecting them so they can verify accuracy and contest bias."
            },

            // TOPIC 2: INNOVATION & DESIGN THINKING (IDs 46–90)
            {
                id: 46,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "How does 'innovation' fundamentally differ from 'invention' in digital business management?",
                options: [
                    "Invention requires utility patents while innovation covers open-source code",
                    "Invention creates a novel idea while innovation commercializes it into value",
                    "Invention occurs inside startups while innovation occurs inside incumbents",
                    "Invention focuses on market launch while innovation focuses on lab discovery"
                ],
                answer: 1,
                explanation: "Invention is the creation of a new technical idea or artifact; innovation requires successful implementation, adoption, and value creation in the market or organization."
            },
            {
                id: 47,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "A traditional physical museum launches an immersive virtual reality platform enabling global audiences to explore reconstructed heritage sites remotely without visiting in person, transforming reach and revenue. How is this classified?",
                options: [
                    "Closed process innovation restricted to internal archival catalog sorting",
                    "Frugal innovation focused on reducing physical ticket printing expenses",
                    "Radical innovation departing from established delivery to create new value",
                    "Continuous incremental improvement of existing museum brochure layouts"
                ],
                answer: 2,
                explanation: "Building an immersive VR platform that departs from physical visits to reach global audiences and redefine value creation represents radical (discontinuous) innovation."
            },
            {
                id: 48,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "If a museum upgrades its existing audio guide by adding three new languages and accessibility captions without altering its core visitor model, how is this classified?",
                options: [
                    "Discontinuous radical innovation creating a brand-new market category",
                    "Business model innovation replacing ticket sales with monthly memberships",
                    "Disruptive low-end innovation targeting non-museum digital consumers",
                    "Incremental innovation improving an existing service within current models"
                ],
                answer: 3,
                explanation: "Small, progressive enhancements to existing offerings that preserve the established operating model represent incremental (continuous) innovation."
            },
            {
                id: 49,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "In Henderson and Clark's innovation typology, what characterizes 'architectural innovation'?",
                options: [
                    "Reconfiguring how existing components link together without changing core tech",
                    "Inventing a breakthrough battery chemistry while keeping device assembly identical",
                    "Outsourcing software engineering to external open-source hackathon teams",
                    "Removing product features to serve price-sensitive emerging consumer segments"
                ],
                answer: 0,
                explanation: "Architectural innovation leaves core component technologies largely intact while fundamentally reconfiguring how those components are linked into an overall system."
            },
            {
                id: 50,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which principle of Tim Brown's Design Thinking framework emphasizes viewing a challenge from multiple human perspectives so all stakeholders are accounted for?",
                options: [
                    "Experimentalism through rapid A/B pricing trials",
                    "Empathy across colleagues, clients, and end users",
                    "Optimism assuming every prototype succeeds initially",
                    "Closed governance limiting feedback to executives"
                ],
                answer: 1,
                explanation: "Empathy in Design Thinking requires imagining the world from multiple perspectives—colleagues, clients, and end users—so all stakeholder needs are addressed."
            },
            {
                id: 51,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "How does Tim Brown define 'Integrative Thinking' as a core principle of Design Thinking?",
                options: [
                    "Merging all corporate departments into a single standardized reporting hierarchy",
                    "Eliminating divergent brainstorming sessions in favor of rapid executive consensus",
                    "Holding opposing ideas and competing constraints in tension to craft superior solutions",
                    "Relying on historical financial spreadsheets to screen out risky user prototypes"
                ],
                answer: 2,
                explanation: "Integrative thinking enables design thinkers to exploit opposing ideas and competing constraints (desirability, feasibility, viability) to synthesize a superior solution."
            },
            {
                id: 52,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "A university conducts in-depth student interviews to understand hybrid learning challenges, uncovering Wi-Fi frustrations and social isolation. Under IDEO's 3-stage Design Thinking model, which stage is this?",
                options: [
                    "Ideation stage focused on brainstorming and prototyping solutions",
                    "Implementation stage focused on scaling platforms across campuses",
                    "Commercialization stage focused on licensing tools to peer schools",
                    "Inspiration stage focused on observing and understanding user needs"
                ],
                answer: 3,
                explanation: "In IDEO's 3-stage framework (Inspiration, Ideation, Implementation), interviewing and observing users to uncover latent needs defines the Inspiration stage."
            },
            {
                id: 53,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "In Rogers' Diffusion of Innovations curve, a tech firm launches a wearable device and within days a group of socially forward opinion leaders buys it and shares reviews online. Who are these consumers?",
                options: [
                    "Early adopters who embrace innovations early and guide peers",
                    "Early majority buyers waiting for proven mainstream reliability",
                    "Late majority consumers adopting only after strong peer pressure",
                    "Laggards who resist change until legacy devices disappear"
                ],
                answer: 0,
                explanation: "Early adopters (13.5%) are risk-tolerant opinion leaders who adopt innovations early and influence broader market diffusion."
            },
            {
                id: 54,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "How do 'Innovators' (2.5% on Rogers' Diffusion curve) differ strategically from 'Early Adopters' (13.5%)?",
                options: [
                    "Innovators demand zero-defect warranties while Early Adopters tolerate unfinished prototypes",
                    "Innovators pursue technology for its own sake while Early Adopters act as social opinion leaders",
                    "Innovators represent the mass market majority while Early Adopters represent skeptical holdouts",
                    "Innovators rely strictly on mass TV ads while Early Adopters ignore peer recommendations"
                ],
                answer: 1,
                explanation: "Innovators are venturesome tech enthusiasts closest to scientific sources, whereas Early Adopters hold the highest degree of social opinion leadership."
            },
            {
                id: 55,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "In a classic four-quadrant Empathy Map used during Design Thinking user research, which four dimensions are mapped?",
                options: [
                    "Internal Strengths, Weaknesses, and Threats",
                    "Valuable, Rare, Inimitable, and Organized",
                    "What the user Says, Thinks, Does, and Feels",
                    "Inspiration, Ideation, Testing, and Scaling"
                ],
                answer: 2,
                explanation: "A classic Empathy Map synthesizes user research into what the user Says, Thinks, Does, and Feels to expose contradictions and deeper needs."
            },
            {
                id: 56,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "What is the primary deliverable of the 'Define' stage in the 5-stage Design Thinking process?",
                options: [
                    "A fully coded production software release ready for store launch",
                    "A financial budget allocating marketing spend across ad channels",
                    "A raw list of 200 unfiltered ideas from group brainstorming",
                    "A human-centered Point of View statement grounded in user insights"
                ],
                answer: 3,
                explanation: "The Define stage synthesizes empathy findings into an actionable, human-centered Point of View (POV) statement framing the core user need and insight."
            },
            {
                id: 57,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "During the 'Ideate' phase of Design Thinking, why do facilitators separate 'divergent thinking' from 'convergent thinking'?",
                options: [
                    "Premature judgment stifles novel concepts before wide options are explored",
                    "Divergent thinking lowers R&D costs while convergent thinking adds staff",
                    "Convergent thinking must always precede user empathy interviews",
                    "Separating them restricts final concept selection to senior executives"
                ],
                answer: 0,
                explanation: "Deferring judgment during divergent ideation maximizes breadth and originality before convergent filtering selects the strongest candidates."
            },
            {
                id: 58,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Why does Design Thinking advocate building low-fidelity, inexpensive prototypes early in the innovation cycle?",
                options: [
                    "To eliminate external user testing before engineering begins",
                    "To test assumptions cheaply and learn from tangible user feedback",
                    "To freeze final technical specifications prior to exploring options",
                    "To replace cross-functional teamwork with solo visual design"
                ],
                answer: 1,
                explanation: "Low-cost prototypes make concepts tangible rapidly so teams can uncover flaws early and iterate before committing heavy engineering resources."
            },
            {
                id: 59,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "Why is the 5-stage Design Thinking methodology described as 'non-linear and iterative' rather than a sequential waterfall?",
                options: [
                    "Teams routinely skip the Empathize phase whenever project timelines compress",
                    "User testing occurs once after commercial launch to audit quarterly revenue",
                    "Insights from prototyping or testing often loop teams back to redefine the problem",
                    "Each stage is executed by an isolated department without backward feedback"
                ],
                answer: 2,
                explanation: "Design Thinking is non-linear because testing a prototype frequently reveals new user insights that send teams back to Empathize, Define, or Ideate."
            },
            {
                id: 60,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "A platform firm opens its APIs to third-party developers and runs global design contests to co-create new features. Which paradigm does this exemplify?",
                options: [
                    "Closed innovation confining all R&D strictly behind internal walls",
                    "Frugal innovation stripping features for low-income rural buyers",
                    "Process innovation automating internal payroll accounting workflows",
                    "Open innovation integrating external knowledge inflows and co-creation"
                ],
                answer: 3,
                explanation: "Open Innovation (Chesbrough) combines internal and external knowledge flows, using open APIs and external contests to accelerate value creation."
            },
            {
                id: 61,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "How does 'Business Model Innovation' fundamentally differ from 'Product Innovation'?",
                options: [
                    "It transforms how value is created, delivered, and captured rather than just product specs",
                    "It focuses exclusively on patenting technical inventions inside internal R&D labs",
                    "It applies solely to physical manufacturing plants rather than digital platforms",
                    "It eliminates existing customer segments to reduce customer acquisition spending"
                ],
                answer: 0,
                explanation: "Business model innovation reconfigures the underlying logic of value creation, delivery, and profit capture rather than merely altering product features."
            },
            {
                id: 62,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which three overlapping criteria must a successful Design Thinking solution balance according to IDEO?",
                options: [
                    "Short-term profitability, patent exclusivity, and media publicity",
                    "Human desirability, technical feasibility, and business viability",
                    "Hardware durability, regulatory immunity, and supply chain speed",
                    "Brand awareness, social media reach, and employee headcount"
                ],
                answer: 1,
                explanation: "Design Thinking operates at the intersection of Desirability (what humans want), Feasibility (what is technically possible), and Viability (what is financially sustainable)."
            },
            {
                id: 63,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "During usability testing of a prototype banking app, users hesitate repeatedly at a 'Transfer' icon, yet state afterward that the interface is 'very intuitive.' What should a Design Thinker prioritize?",
                options: [
                    "Post-test verbal feedback because users articulate needs accurately",
                    "Removing the transfer feature entirely to declutter the screen",
                    "Observed behavioral hesitation over self-reported verbal praise",
                    "Launching immediately because survey satisfaction scores are high"
                ],
                answer: 2,
                explanation: "In Design Thinking, observed user behavior ('Does') exposes real usability friction far more reliably than polite self-reported statements ('Says')."
            },
            {
                id: 64,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which of the following represents an 'external driver' of corporate innovation rather than an internal driver?",
                options: [
                    "An internal R&D lab inventing a faster database compression engine",
                    "Executive leadership tying annual bonuses to product launch targets",
                    "Employee proposals submitted through an internal intranet portal",
                    "Stricter regulations, rising customer expectations, and higher rivalry"
                ],
                answer: 3,
                explanation: "External drivers originate outside the organization—including stricter regulations, competitive pressure, societal shifts, and rising customer expectations."
            },
            {
                id: 65,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "What characterizes 'Process Innovation' within a digital enterprise?",
                options: [
                    "Adopting new workflows or digital systems that improve creation or delivery",
                    "Launching a new consumer mobile game with in-app cosmetic purchases",
                    "Redesigning the corporate logo and visual identity across social media",
                    "Acquiring a rival brand to consolidate regional market control"
                ],
                answer: 0,
                explanation: "Process innovation transforms how products or services are produced and delivered—such as digital ticketing or automated warehouse fulfillment."
            },
            {
                id: 66,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "Why must a 'How Might We...' (HMW) prompt in Design Thinking be calibrated between being too broad and too narrow?",
                options: [
                    "Too broad breaches IP confidentiality while too narrow exceeds R&D budgets",
                    "Too broad overwhelms teams while too narrow dictates a single premature fix",
                    "Too broad skips user empathy while too narrow prevents prototype testing",
                    "Too broad applies only to B2B platforms while too narrow fits B2C apps"
                ],
                answer: 1,
                explanation: "A well-scoped 'How Might We' question opens creative space for diverse ideas without prescribing the solution upfront or paralyzing the team."
            },
            {
                id: 67,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "In Rogers' Diffusion of Innovations framework, which group adopts a technology just before the average member of society, motivated by practical utility and peer proof?",
                options: [
                    "Innovators experimenting with unstable early beta software builds",
                    "Laggards distrusting digital tools in favor of legacy routines",
                    "Early majority pragmatists adopting once proven utility is clear",
                    "Internal R&D engineers who authored the core system code"
                ],
                answer: 2,
                explanation: "The Early Majority (34%) consists of deliberate pragmatists who adopt innovations once solid evidence of practical reliability exists."
            },
            {
                id: 68,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "What defines 'frugal innovation' (such as Jugaad) in digital business management?",
                options: [
                    "Investing heavily in luxury brand positioning to justify premium markups",
                    "Freezing software feature updates indefinitely to cut engineering payroll",
                    "Licensing mature competitor patents to avoid internal research spending",
                    "Using limited resources creatively to deliver accessible, high-value solutions"
                ],
                answer: 3,
                explanation: "Frugal innovation (exemplified by Jugaad) demonstrates that innovation need not be high-tech or expensive—it uses constrained resources ingeniously to create value."
            },
            {
                id: 69,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which Design Thinking principle reflects the conviction that at least one superior solution exists even when constraints appear daunting?",
                options: [
                    "Optimism",
                    "Skepticism",
                    "Dogmatism",
                    "Conformity"
                ],
                answer: 0,
                explanation: "Tim Brown defines Optimism as the belief that no matter how challenging the constraints, at least one potential solution is better than the status quo."
            },
            {
                id: 70,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "A consumer brand invites thousands of external users to submit and vote on new product concepts via an online portal, rewarding winning contributors. Which mechanism is this?",
                options: [
                    "Closed vertical integration of upstream raw material suppliers",
                    "Crowdsourcing ideation and validation from external solvers",
                    "Defensive patent thicket building to block rival market entry",
                    "Low-end disruptive pricing aimed at discount retail channels"
                ],
                answer: 1,
                explanation: "Crowdsourcing broadcasts an internal challenge to an external crowd of solvers via digital platforms to generate and validate solutions."
            },
            {
                id: 71,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Why does Design Thinking study 'extreme users' (such as power users and complete novices) during empathy research?",
                options: [
                    "Extreme users generate over eighty percent of mature industry revenue",
                    "Extreme users require shorter interview protocols than average shoppers",
                    "Extreme users highlight latent needs and workarounds mainstream users miss",
                    "Extreme users consistently validate the design team's initial assumptions"
                ],
                answer: 2,
                explanation: "Studying extreme users amplifies edge-case pain points and creative workarounds that often unlock breakthroughs benefiting mainstream users as well."
            },
            {
                id: 72,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "Which assumption underpins the traditional 'Closed Innovation' paradigm?",
                options: [
                    "External startups and universities hold knowledge firms should license in",
                    "Intellectual property should be shared via open SDKs to grow ecosystems",
                    "Customer co-creation workshops outperform proprietary internal R&D labs",
                    "A firm must discover, develop, and commercialize ideas internally to profit"
                ],
                answer: 3,
                explanation: "Closed innovation assumes successful innovation requires strict internal control—generating, developing, and commercializing ideas entirely inside organizational boundaries."
            },
            {
                id: 73,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "In the 5-stage Design Thinking cycle, which stage directly follows 'Empathize'?",
                options: [
                    "Define — synthesizing insights into a human-centered problem",
                    "Implement — scaling production software across global regions",
                    "Monetize — structuring tiered subscription pricing packages",
                    "Audit — verifying regulatory compliance with privacy statutes"
                ],
                answer: 0,
                explanation: "The five stages are Empathize → Define → Ideate → Prototype → Test (with continuous iterative loops)."
            },
            {
                id: 74,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "An e-mobility firm shifts from selling electric scooters outright to offering a monthly subscription covering maintenance, battery swaps, and theft coverage. What primary innovation type is this?",
                options: [
                    "Incremental component innovation upgrading scooter brake pad alloys",
                    "Business model innovation reconfiguring value delivery and revenue",
                    "Closed R&D innovation focused on proprietary battery cell chemistry",
                    "Process innovation automating warehouse inventory barcode scanning"
                ],
                answer: 1,
                explanation: "Transitioning from one-time hardware sales to a recurring subscription service transforms how value is delivered and monetized—a classic business model innovation."
            },
            {
                id: 75,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "How does 'Experimentalism' operate within a Design Thinking team?",
                options: [
                    "Delaying all mockups until quantitative market research is 100% certain",
                    "Penalizing product teams whenever early user feedback disproves a concept",
                    "Exploring constraints creatively through iterative prototyping and testing",
                    "Standardizing customer touchpoints around rigid legacy templates"
                ],
                answer: 2,
                explanation: "Experimentalism treats ideas as testable hypotheses—posing questions and refining prototypes iteratively rather than relying on abstract debate."
            },
            {
                id: 76,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "When an Empathy Map exposes a sharp gap between what a user 'Says' ('I protect my privacy') and 'Does' ('Grants full contact access to free apps'), how should a Design Thinker treat this?",
                options: [
                    "As evidence that the respondent is unreliable and should be excluded",
                    "As confirmation that privacy disclosures should be lengthened further",
                    "As proof that qualitative empathy mapping is inferior to web analytics",
                    "As a high-value insight revealing hidden behavioral friction and trade-offs"
                ],
                answer: 3,
                explanation: "Contradictions between 'Says' and 'Does' uncover deep behavioral tensions where thoughtful design can resolve user friction."
            },
            {
                id: 77,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Why does Design Thinking emphasize multidisciplinary 'Collaboration' rather than relying solely on industrial or UX designers?",
                options: [
                    "Complex challenges require blending engineering, business, and human lenses",
                    "Cross-functional teams eliminate project budget and timeline constraints",
                    "Design specialists lack organizational authority to interview end users",
                    "Multi-departmental workshops guarantee rapid consensus on every feature"
                ],
                answer: 0,
                explanation: "Combining engineers, business strategists, designers, and domain experts integrates desirability, feasibility, and viability throughout problem solving."
            },
            {
                id: 78,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "In Rogers' Diffusion of Innovations theory, which attribute measures how easily an innovation can be tested on a limited basis prior to full adoption?",
                options: [
                    "Observability, which reflects how visible results are to peer networks",
                    "Trialability, which lowers perceived adopter risk via low-stakes testing",
                    "Compatibility, which gauges fit with existing user values and habits",
                    "Complexity, which assesses how difficult an innovation is to understand"
                ],
                answer: 1,
                explanation: "Rogers identified five adoption attributes: Relative Advantage, Compatibility, Complexity, Trialability, and Observability."
            },
            {
                id: 79,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "What is a Minimum Viable Product (MVP) in iterative digital innovation?",
                options: [
                    "A feature-complete flagship platform engineered over multi-year cycles",
                    "An internal pitch deck created exclusively for venture capital committees",
                    "The simplest functional release built to validate core hypotheses with users",
                    "A discounted legacy product sold without technical support warranties"
                ],
                answer: 2,
                explanation: "An MVP includes just enough core functionality to test key value hypotheses with early users and generate validated learning."
            },
            {
                id: 80,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "What primarily motivates 'Late Majority' consumers (34% on Rogers' Diffusion curve) to adopt a digital innovation?",
                options: [
                    "Desire to act as visionary trendsetters among technology enthusiasts",
                    "Curiosity about experimental beta features before bugs are patched",
                    "Direct invitations from academic research labs during early trials",
                    "Economic necessity and peer pressure once the solution becomes standard"
                ],
                answer: 3,
                explanation: "Skeptical and resource-constrained, the Late Majority adopts only after an innovation becomes mainstream and social or economic necessity mounts."
            },
            {
                id: 81,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which activity best characterizes the 'Implementation' stage in IDEO's 3-stage Design Thinking model?",
                options: [
                    "Building the business case and scaling the validated solution to market",
                    "Shadowing hospital nurses during shifts to observe workflow bottlenecks",
                    "Running a silent sticky-note brainstorming session for novel concepts",
                    "Sketching rough cardboard mockups of a handheld diagnostic device"
                ],
                answer: 0,
                explanation: "Implementation translates validated prototypes from the design studio into a viable business case, operational rollout, and market scaling."
            },
            {
                id: 82,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "A spreadsheet software firm notices users creatively adapting its grid tool to plan wedding seating charts, and launches dedicated event templates. Which innovation source is this?",
                options: [
                    "Top-down regulatory compliance mandated by financial reporting boards",
                    "Emergent lead-user adaptations revealing unmet market opportunities",
                    "Closed-lab scientific research in relational database compression",
                    "Defensive patent litigation against competing office software suites"
                ],
                answer: 1,
                explanation: "Observing unexpected user hacks and lead-user adaptations is a vital external source of product and market innovation."
            },
            {
                id: 83,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "How does 'Incremental Innovation' differ from 'Radical Innovation' regarding organizational capabilities?",
                options: [
                    "Incremental requires new factories while radical relies on existing tools",
                    "Incremental occurs only in startups while radical occurs only in monopolies",
                    "Incremental builds on existing skills while radical often renders them obsolete",
                    "Incremental targets new industries while radical serves loyal niche buyers"
                ],
                answer: 2,
                explanation: "Incremental innovation reinforces existing organizational capabilities with lower risk, whereas radical innovation creates new trajectories that can obsolete legacy competencies."
            },
            {
                id: 84,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "During a Design Thinking 'Test' session, why should facilitators avoid defending a prototype or explaining how it is 'meant' to be used?",
                options: [
                    "Explaining workflows breaches non-disclosure agreements with testers",
                    "Participants are barred from asking questions during usability trials",
                    "Facilitators remain silent to score users on task completion speed",
                    "Defending the design hides usability flaws and blocks authentic discovery"
                ],
                answer: 3,
                explanation: "Design Thinkers 'prototype as if they are right, and test as if they are wrong'—observing authentic user struggles without defending the design."
            },
            {
                id: 85,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "What defines 'inbound (outside-in) open innovation'?",
                options: [
                    "Sourcing external ideas, startups, or IP to enrich internal innovation",
                    "Licensing unused internal patents out to external industry partners",
                    "Restricting R&D recruitment exclusively to internal graduate trainees",
                    "Closing public APIs to prevent third-party apps from reading data"
                ],
                answer: 0,
                explanation: "Inbound (outside-in) open innovation brings external knowledge, technologies, or crowdsourced ideas inside the firm (e.g., LEGO Ideas competitions)."
            },
            {
                id: 86,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "What defines 'outbound (inside-out) open innovation'?",
                options: [
                    "Sourcing raw components from overseas suppliers to lower unit costs",
                    "Sharing or licensing internal IP and SDKs externally to create value",
                    "Hiring external management consultants to audit internal HR policies",
                    "Acquiring a competitor's user database during a corporate merger"
                ],
                answer: 1,
                explanation: "Outbound (inside-out) open innovation shares unused internal ideas, patents, or SDKs with external partners (e.g., Google Play SDKs) better positioned to commercialize them."
            },
            {
                id: 87,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "A human-centered Point of View (POV) statement in the Define stage synthesizes which three elements?",
                options: [
                    "Target revenue, quarterly ad budget, and projected gross margin",
                    "Software architecture, database schema, and cloud hosting region",
                    "User persona, specific unmet need, and surprising empathy insight",
                    "Competitor weaknesses, patent expiry dates, and legal disclaimers"
                ],
                answer: 2,
                explanation: "A Design Thinking POV statement is structured as: '[Persona] needs a way to [Need] because [Surprising Insight]'."
            },
            {
                id: 88,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "Which adopter group on Rogers' Diffusion curve is the final 16% to adopt an innovation, typically guided by tradition and skepticism?",
                options: [
                    "Early adopters",
                    "Early majority",
                    "Innovators",
                    "Laggards"
                ],
                answer: 3,
                explanation: "Laggards (16%) are traditionalists with lower financial liquidity and high skepticism who adopt only out of necessity when legacy options vanish."
            },
            {
                id: 89,
                topic: "Innovation & Design Thinking",
                difficulty: "Hard",
                question: "Why do many digital innovations stall in the 'chasm' between Early Adopters and the Early Majority?",
                options: [
                    "Early Majority pragmatists demand proven reliability over visionary promises",
                    "Early Adopters refuse to share product feedback on public review sites",
                    "Regulators restrict mass advertising once market share passes 15%",
                    "Early Majority buyers prefer paying higher prices for unfinished betas"
                ],
                answer: 0,
                explanation: "Crossing the chasm requires shifting from visionary appeal (which attracts Early Adopters) to whole-product reliability and peer proof (demanded by the Early Majority)."
            },
            {
                id: 90,
                topic: "Innovation & Design Thinking",
                difficulty: "Medium",
                question: "How does 'Customer Journey Mapping' support Design Thinking teams?",
                options: [
                    "It replaces financial accounting in quarterly investor disclosures",
                    "It charts end-to-end touchpoints and emotions to pinpoint friction gaps",
                    "It monitors internal server CPU loads across cloud availability zones",
                    "It restricts UX teams to analyzing post-purchase warranty claims"
                ],
                answer: 1,
                explanation: "Customer journey maps visualize every touchpoint, action, and emotional high/low across the experience to identify pain points ripe for innovation."
            },

            // TOPIC 3: DISRUPTION & TRANSFORMATION (IDs 91–130)
            {
                id: 91,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "A company scans thousands of paper training manuals into searchable PDF files stored in the cloud without changing workflows. How is this classified?",
                options: [
                    "Digitalization — redesigning cross-functional work processes",
                    "Digital Transformation — reinventing culture and value capture",
                    "Digitization — converting analog records into digital formats",
                    "Low-end disruption — targeting over-served buyers with cheap tools"
                ],
                answer: 2,
                explanation: "Digitization is the technical conversion of analog or physical information (paper manuals) into digital representation (searchable PDFs)."
            },
            {
                id: 92,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "How does 'Digitalization' fundamentally differ from 'Digitization' in an enterprise setting?",
                options: [
                    "Digitalization scans paper documents without altering business processes",
                    "Digitalization requires exiting core markets to enter adjacent industries",
                    "Digitalization refers strictly to upgrading physical server cooling racks",
                    "Digitalization leverages digital data to automate and redesign workflows"
                ],
                answer: 3,
                explanation: "While Digitization converts analog information to digital bits, Digitalization applies digital technologies to streamline and transform operational processes."
            },
            {
                id: 93,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "What distinguishes holistic 'Digital Transformation (DX)' from isolated Digitalization projects?",
                options: [
                    "DX reinvents organizational culture, strategy, and value creation models",
                    "DX concludes once legacy paper archives are migrated to cloud storage",
                    "DX focuses purely on upgrading employee laptops in back-office teams",
                    "DX replaces executive governance with autonomous ERP software modules"
                ],
                answer: 0,
                explanation: "Digital Transformation goes beyond process automation to reshape organizational culture, governance, operating models, and customer value propositions."
            },
            {
                id: 94,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "In Clayton Christensen's 'Innovator's Dilemma,' why do well-managed incumbents repeatedly stumble when facing disruptive innovations?",
                options: [
                    "Incumbent executives lack the capital reserves to acquire early startups",
                    "Serving high-margin core clients blinds them to initially inferior entrants",
                    "Mainstream buyers abandon incumbents immediately for low-frills tools",
                    "Competition laws forbid incumbents from investing in internal R&D labs"
                ],
                answer: 1,
                explanation: "Rational resource allocation toward high-margin mainstream customers leads incumbents to overlook low-margin footholds until disruptors improve enough to capture the core market."
            },
            {
                id: 95,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "How does a 'Low-End Foothold' disruption differ from a 'New-Market Foothold' disruption?",
                options: [
                    "Low-end relies on breakthrough patents while new-market uses state subsidies",
                    "Low-end targets luxury enterprise accounts while new-market targets incumbents",
                    "Low-end serves over-served price buyers while new-market converts non-consumers",
                    "Low-end increases product complexity while new-market raises retail prices"
                ],
                answer: 2,
                explanation: "Low-end disruptors offer 'good-enough' performance at lower prices to over-served customers, whereas new-market disruptors turn former non-consumers into active buyers."
            },
            {
                id: 96,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "A startup offers simple browser bookkeeping for freelancers who previously tracked receipts in notebooks because ERP suites were too costly and complex. Which foothold is this?",
                options: [
                    "Low-end foothold undercutting luxury enterprise ERP suite prices",
                    "Sustaining innovation enhancing multi-currency global bank tools",
                    "Closed architectural innovation protecting legacy mainframe systems",
                    "New-market foothold converting non-consumers into software users"
                ],
                answer: 3,
                explanation: "By making bookkeeping accessible and affordable for freelancers who previously did not buy accounting software at all, the startup establishes a new-market foothold."
            },
            {
                id: 97,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Which statement accurately defines 'Sustaining Innovation' in Christensen's framework?",
                options: [
                    "Improving performance along dimensions valued by mainstream customers",
                    "Launching an inferior, low-cost product aimed solely at non-consumers",
                    "Replacing physical retail stores with decentralized P2P marketplaces",
                    "Exiting profitable market tiers to satisfy environmental compliance"
                ],
                answer: 0,
                explanation: "Sustaining innovations (incremental or radical) enhance product performance along metrics mainstream customers already value—a battle incumbents usually win."
            },
            {
                id: 98,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Why does Christensen advise incumbents to commercialize a disruptive innovation inside a separate, autonomous business unit?",
                options: [
                    "Tax statutes bar incumbent divisions from selling lower-priced tiers",
                    "Parent profit metrics and resource filters would otherwise starve it",
                    "Autonomous units eliminate the need for board oversight or capital",
                    "Mainstream clients forbid incumbents from operating secondary brands"
                ],
                answer: 1,
                explanation: "An independent unit with tailored cost structures and growth KPIs shields the nascent disruptive venture from being starved by the parent firm's high-margin allocation rules."
            },
            {
                id: 99,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "What are the Three Core Challenges of Digital Transformation (DX) emphasized in the curriculum?",
                options: [
                    "Patent litigation, commercial real estate zoning, and exchange rates",
                    "Executive bonuses, quarterly dividend ratios, and corporate tax audits",
                    "Culture & skills, wider external ecosystems, and legacy infrastructure",
                    "Factory assembly lines, mineral extraction, and maritime freight routes"
                ],
                answer: 2,
                explanation: "The three core DX challenges are: (1) Culture & skills within the organization, (2) Ecosystems / wider external environment, and (3) Infrastructure & technology."
            },
            {
                id: 100,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "An insurer buys an expensive enterprise AI platform without defining business KPIs, upskilling underwriters, or connecting siloed databases. Which Digital Mindset pitfall does this show?",
                options: [
                    "Over-investing in agile customer discovery prior to software procurement",
                    "Applying low-end disruptive pricing to high-risk commercial insurance lines",
                    "Prioritizing cultural transformation ahead of cloud infrastructure setup",
                    "Pursuing 'technology for technology's sake' without business value alignment"
                ],
                answer: 3,
                explanation: "A mature Digital Mindset avoids shiny-object 'tech for tech's sake' adoption, ensuring every technology investment is justified by clear business value and human readiness."
            },
            {
                id: 101,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "In digital product rollouts, how does a 'Digital Mindset' balance speed to market against the temptation of exhaustive pre-launch perfection?",
                options: [
                    "Launching lean iterations fast to test value while avoiding purposeless tech",
                    "Delaying release for years until every conceivable edge case is engineered",
                    "Deploying untested software blindly without tracking adoption or ROI",
                    "Delegating strategic product direction entirely to external IT vendors"
                ],
                answer: 0,
                explanation: "A Digital Mindset embraces fast, iterative releases that validate hypotheses early with real users—paired with disciplined justification of business value."
            },
            {
                id: 102,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Within the 'Infrastructure & Technology' challenge of Digital Transformation, why do legacy systems and data silos hinder agility?",
                options: [
                    "Legacy mainframes require zero power and minimal technical maintenance",
                    "Monolithic systems and isolated data block real-time cross-unit analytics",
                    "Data silos encrypt customer records against internal marketing analytics",
                    "Monolithic architectures force staff onto open-source collaboration apps"
                ],
                answer: 1,
                explanation: "Rigid legacy IT architectures and disconnected departmental data silos impede seamless data integration, slowing digital customer experiences and analytics."
            },
            {
                id: 103,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Why is 'Culture & Skills' widely regarded as a tougher barrier to Digital Transformation than procuring cloud infrastructure?",
                options: [
                    "Cloud vendors restrict enterprise licenses to digital-native startups",
                    "Technical infrastructure rarely requires security patches after rollout",
                    "Cloud capacity scales rapidly while shifting habits takes sustained leadership",
                    "Employees abandon familiar routines immediately when new tools launch"
                ],
                answer: 2,
                explanation: "Technology can be purchased quickly, whereas overcoming organizational silos, risk aversion, and skill gaps demands deep cultural and leadership change."
            },
            {
                id: 104,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "How does the 'Ecosystem / Wider External Environment' challenge shape an incumbent's Digital Transformation?",
                options: [
                    "Firms can disregard external suppliers once internal ERP tools upgrade",
                    "External ecosystems insulate incumbents from digital-native challengers",
                    "Regulatory agencies automatically subsidize private cloud migrations",
                    "Firms must align partners, platforms, regulations, and user expectations"
                ],
                answer: 3,
                explanation: "DX never occurs in isolation; firms must orchestrate external partners, platform ecosystems, regulators, and digitally empowered customers."
            },
            {
                id: 105,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "A regional airline sees corporate flyers replacing one-day business trips with high-definition video calls. From the airline's perspective, video conferencing represents:",
                options: [
                    "A cross-industry disruptive substitute reshaping customer behavior",
                    "A sustaining innovation within commercial jet turbine engineering",
                    "An internal process digitization of airport baggage-handling tags",
                    "A closed architectural upgrade to airline co-branded credit cards"
                ],
                answer: 0,
                explanation: "Video conferencing disrupts short-haul business air travel by providing a faster, cheaper, lower-friction alternative to physical meetings."
            },
            {
                id: 106,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Which sequence accurately orders digital maturity from basic analog conversion to holistic strategic reinvention?",
                options: [
                    "Digital Transformation → Digitalization → Digitization",
                    "Digitization → Digitalization → Digital Transformation",
                    "Digitalization → Digitization → Digital Transformation",
                    "Digitization → Digital Transformation → Digitalization"
                ],
                answer: 1,
                explanation: "Digitization (analog to digital info) enables Digitalization (digital processes/workflows), which underpins holistic Digital Transformation (business model and cultural reinvention)."
            },
            {
                id: 107,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Why do strategy scholars debate whether Uber fits Clayton Christensen's strict model of Disruptive Innovation?",
                options: [
                    "Uber launched without relying on mobile apps or real-time GPS mapping",
                    "Uber began exclusively in rural farming villages lacking public transit",
                    "Uber served mainstream taxi riders with superior UX rather than a low-end foothold",
                    "Uber priced rides triple the cost of luxury chauffeur limousines initially"
                ],
                answer: 2,
                explanation: "Christensen noted that Uber did not start in a low-end or non-consumer foothold; it immediately delivered superior convenience to mainstream taxi users."
            },
            {
                id: 108,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "In an organization with a mature 'Digital Mindset,' how are failed experiments and disproven hypotheses handled?",
                options: [
                    "As career-damaging mistakes triggering immediate departmental budget cuts",
                    "As confidential setbacks concealed from cross-functional product squads",
                    "As confirmation that multi-year waterfall planning outperforms agile",
                    "As validated learning signals used to pivot and refine product iterations"
                ],
                answer: 3,
                explanation: "A Digital Mindset fosters psychological safety and rapid experimentation, treating early failures as inexpensive learning inputs."
            },
            {
                id: 109,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "A traditional bank launches a standalone neobank brand with its own cloud stack, agile squads, and transparent fee model for digital-first savers. Which strategic response is this?",
                options: [
                    "Building an autonomous challenger unit to bypass legacy inertia",
                    "Retreating exclusively into ultra-high-net-worth private banking",
                    "Lobbying regulators to restrict mobile banking apps nationwide",
                    "Scanning paper branch brochures without altering core fee tiers"
                ],
                answer: 0,
                explanation: "Creating a separate, autonomous digital venture allows an incumbent to adopt agile practices and new unit economics free from legacy IT and cultural constraints."
            },
            {
                id: 110,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "What occurs during the culminating phase of a classic Disruptive Innovation trajectory?",
                options: [
                    "The entrant remains permanently restricted to tiny, low-margin niches",
                    "The entrant improves quality enough to win mainstream buyers from incumbents",
                    "The incumbent acquires the entrant and shuts down its digital platform",
                    "Mainstream customers revert back to manual paper-based transactions"
                ],
                answer: 1,
                explanation: "Disruption is a process: after gaining a low-end or new-market foothold, the entrant improves along mainstream dimensions until it displaces incumbents."
            },
            {
                id: 111,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "A grocery chain replaces manual shelf clipboard checks with smart shelf sensors that automatically trigger warehouse replenishment orders. How is this best classified?",
                options: [
                    "Pure digitization because physical shelves are scanned into PDFs",
                    "Full Digital Transformation because the chain closed physical stores",
                    "Digitalization of inventory workflows using connected sensor data",
                    "New-market disruption creating demand among non-grocery shoppers"
                ],
                answer: 2,
                explanation: "Automating and optimizing an operational workflow (inventory replenishment) via connected digital data is a textbook example of Digitalization."
            },
            {
                id: 112,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Why do 'over-served customers' create a strategic opening for low-end disruptors?",
                options: [
                    "Over-served customers demand bespoke consulting with every purchase",
                    "Over-served customers prefer slower delivery and higher unit prices",
                    "Incumbents refuse to sell products in major metropolitan markets",
                    "Incumbents add costly features beyond what many buyers use or value"
                ],
                answer: 3,
                explanation: "When incumbents overshoot mainstream needs with complex, expensive features, price-sensitive customers gladly switch to simpler, 'good-enough' alternatives."
            },
            {
                id: 113,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "What does 'organizational ambidexterity' mean in Digital Transformation strategy?",
                options: [
                    "Simultaneously optimizing the core business while exploring disruptions",
                    "Operating physical branches across both European and Asian markets",
                    "Requiring software engineers to code in two programming languages",
                    "Alternating fiscal years between cutting R&D and buying competitors"
                ],
                answer: 0,
                explanation: "Organizational ambidexterity balances operational efficiency in the existing core ('exploitation') with agile experimentation for future growth ('exploration')."
            },
            {
                id: 114,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Which leadership shift is essential when moving from traditional hierarchy to a Digital Mindset?",
                options: [
                    "Centralizing every minor UI design decision in the CEO's office",
                    "Shifting from command-and-control to empowered cross-functional teams",
                    "Replacing live customer analytics with annual executive intuition",
                    "Isolating IT engineers from commercial business strategy meetings"
                ],
                answer: 1,
                explanation: "A Digital Mindset empowers cross-functional teams with clear strategic guardrails and real-time data so decisions happen rapidly close to the customer."
            },
            {
                id: 115,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Why can accumulated 'technical debt' severely stall an incumbent's Digital Transformation?",
                options: [
                    "Technical debt refers to corporate bonds issued to fund cloud centers",
                    "Technical debt forces cloud providers to throttle network bandwidth",
                    "Quick-fix code and legacy architectures make integrations slow and fragile",
                    "Accumulated technical debt erases historical customer order records"
                ],
                answer: 2,
                explanation: "Technical debt—the implied cost of rework from expedient, outdated architecture—cripples an incumbent's ability to deploy new digital features rapidly."
            },
            {
                id: 116,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "An audio streaming firm leverages listener analytics to launch original podcast studios and live-event ticketing, shifting from distribution to ecosystem value. This is:",
                options: [
                    "Simple digitization of analog vinyl records into MP3 audio files",
                    "Low-end disruption targeting listeners who never owned radios",
                    "Defensive cost-cutting by eliminating artist royalty contracts",
                    "Digital Transformation expanding business model and ecosystem scope"
                ],
                answer: 3,
                explanation: "Expanding from digital distribution into original content and live ecosystem monetization exemplifies holistic Digital Transformation."
            },
            {
                id: 117,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "In Christensen's disruption model, what typically happens to an incumbent's profit margins when it retreats upmarket against a low-end entrant?",
                options: [
                    "Short-term margins rise even as the firm surrenders core market volume",
                    "Gross profit margins collapse immediately to zero across all tiers",
                    "Regulatory penalties force the incumbent to refund prior earnings",
                    "The incumbent recaptures all low-end buyers within two quarters"
                ],
                answer: 0,
                explanation: "Fleeing upmarket boosts short-term gross margins (making quarterly financials look strong), which traps incumbents in a shrinking high-end niche."
            },
            {
                id: 118,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "How does 'upskilling and reskilling' address the Culture & Skills challenge of Digital Transformation?",
                options: [
                    "Replacing the entire workforce every two years with external vendors",
                    "Equipping existing staff with data literacy and agile skills alongside hires",
                    "Training employees exclusively to operate legacy mainframe terminals",
                    "Restricting digital training solely to senior corporate leaders"
                ],
                answer: 1,
                explanation: "Sustainable DX blends targeted external hiring with broad internal upskilling so domain experts can thrive in digital workflows."
            },
            {
                id: 119,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "An industrial turbine maker embeds IoT sensors and shifts from selling machines outright to guaranteeing 99.9% uptime via predictive maintenance contracts. Why is this DX rather than Digitization?",
                options: [
                    "It converts paper maintenance logs into cloud spreadsheet tables",
                    "It reduces the physical weight of steel turbine blades by ten percent",
                    "It reinvents the value proposition, client relationship, and revenue model",
                    "It restricts equipment sales exclusively to defense contractors"
                ],
                answer: 2,
                explanation: "Shifting from transactional hardware sales to outcome-based predictive services ('uptime-as-a-service') fundamentally transforms the business model."
            },
            {
                id: 120,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Why is 'cybersecurity and resilience' central to the Infrastructure & Technology challenge of DX?",
                options: [
                    "Cybersecurity eliminates the need for staff phishing awareness",
                    "Connected ecosystems are inherently immune to ransomware attacks",
                    "Security controls prevent customers from using mobile banking apps",
                    "Connected cloud APIs and IoT endpoints widen the attack surface"
                ],
                answer: 3,
                explanation: "As firms link legacy systems to cloud platforms, IoT devices, and external partners, embedded cybersecurity becomes foundational to trust and continuity."
            },
            {
                id: 121,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Which diagnostic question best distinguishes genuine 'Digital Transformation' from 'Cosmetic Digitalization'?",
                options: [
                    "Did our value creation and decision-making change, or did we just digitize forms?",
                    "How many PDF brochures were uploaded to our corporate website last quarter?",
                    "Did our IT team purchase the most expensive enterprise cloud suite available?",
                    "Have we replaced all human support agents with unmonitored chatbots?"
                ],
                answer: 0,
                explanation: "True DX reshapes how an organization creates value, organizes work, and serves customers—whereas cosmetic digitalization merely puts a digital veneer over legacy processes."
            },
            {
                id: 122,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "In disruptive innovation theory, how is a 'non-consumer' defined?",
                options: [
                    "A wealthy enterprise client who renews flagship software licenses annually",
                    "Someone lacking the money, skills, or access to use complex incumbent solutions",
                    "A rival software engineer who reverse-engineers competitor product features",
                    "A government auditor who inspects industry compliance with safety codes"
                ],
                answer: 1,
                explanation: "Non-consumers are people excluded from an existing market because incumbent products are too costly, complicated, or centralized—prime targets for new-market disruption."
            },
            {
                id: 123,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Why do cross-functional 'product squads' outperform traditional functional silos during Digital Transformation?",
                options: [
                    "Product squads operate without budgets, timelines, or executive KPIs",
                    "Functional silos prevent software engineers from writing unit tests",
                    "Collocating business, UX, and engineering ownership cuts handoff delays",
                    "Cross-functional teams eliminate the need for customer user research"
                ],
                answer: 2,
                explanation: "Persistent, cross-functional product teams align engineering, UX, and business outcomes around continuous customer value rather than slow departmental handoffs."
            },
            {
                id: 124,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "What is 'platform envelopment' in digital ecosystem competition?",
                options: [
                    "A hardware startup patents a protective casing for smartphone displays",
                    "A regulator forces a dominant platform to divest its cloud subsidiary",
                    "A logistics firm wraps e-commerce parcels in recyclable paper mailers",
                    "A platform enters an adjacent market by bundling its feature with shared users"
                ],
                answer: 3,
                explanation: "Platform envelopment occurs when an adjacent platform leverages overlapping user bases and multi-product bundling to swallow a standalone rival's market."
            },
            {
                id: 125,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "When legacy newspapers digitized print articles onto free websites with banner ads, why did this move fail to stop disruption by digital platforms?",
                options: [
                    "It mirrored print workflows online while search and social unbundled news",
                    "Readers refused to consume journalism on desktop or mobile browsers",
                    "Print publishers were legally barred from offering digital subscriptions",
                    "Banner ads generated ten times more margin than print classifieds"
                ],
                answer: 0,
                explanation: "Simply digitizing print content preserved legacy editorial assumptions while search and social platforms unbundled news and captured targeted advertising."
            },
            {
                id: 126,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "How does 'data-driven decision making' reinforce a Digital Mindset?",
                options: [
                    "Replacing qualitative customer empathy entirely with raw server logs",
                    "Validating assumptions via live user metrics rather than intuition alone",
                    "Delaying strategic pivots until five years of historical data accumulate",
                    "Assigning leadership promotions via automated random-selection scripts"
                ],
                answer: 1,
                explanation: "A Digital Mindset pairs strategic judgment with empirical experimentation, using live behavioral metrics to validate or falsify hypotheses."
            },
            {
                id: 127,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "A college adopts a cloud Learning Management System where faculty merely upload static scans of typed notes while keeping lectures and exams unchanged. Which stage is this?",
                options: [
                    "Radical business model disruption replacing degrees with micro-badges",
                    "Agile iterative prototyping of adaptive AI tutoring pathways",
                    "Basic digitization of handouts without deeper pedagogical transformation",
                    "Ecosystem platformization linking global employers to live classes"
                ],
                answer: 2,
                explanation: "Uploading static digital files into a portal without redesigning learning interactions or value creation remains at the stage of basic digitization."
            },
            {
                id: 128,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "Why is 'executive sponsorship' necessary—yet insufficient by itself—for successful Digital Transformation?",
                options: [
                    "Executives write production cloud code while engineers handle client sales",
                    "Middle managers automatically block every project endorsed by the board",
                    "Executive sponsorship eliminates the need to modernize legacy IT systems",
                    "Top vision unlocks funding, but middle management and frontline skills execute"
                ],
                answer: 3,
                explanation: "DX demands top-down strategic commitment to align budgets and incentives, paired with middle-management empowerment and frontline capability building."
            },
            {
                id: 129,
                topic: "Disruption & Transformation",
                difficulty: "Hard",
                question: "Which scenario best illustrates a challenger moving 'upmarket' along a disruptive trajectory?",
                options: [
                    "A simple browser photo tool adds RAW layers and team workflows to win agencies",
                    "A luxury Swiss watchmaker releases a limited tourbillon priced at €150,000",
                    "An enterprise ERP vendor strips features to launch a free calculator app",
                    "A supermarket chain converts paper loyalty stamps into a mobile barcode"
                ],
                answer: 0,
                explanation: "Starting with an accessible, low-frills browser tool for casual users and steadily adding pro capabilities to capture enterprise agency clients exemplifies upmarket disruption."
            },
            {
                id: 130,
                topic: "Disruption & Transformation",
                difficulty: "Medium",
                question: "What is the primary risk of treating Digital Transformation as a finite 'IT project' with a fixed completion date?",
                options: [
                    "IT departments finish migrations too fast and lack maintenance budgets",
                    "Tech and customer expectations evolve continuously requiring ongoing agility",
                    "Fixed end dates violate international accounting rules for software assets",
                    "Customers prefer digital interfaces that stay unchanged for decades"
                ],
                answer: 1,
                explanation: "Digital Transformation is an ongoing organizational capability for continuous adaptation rather than a one-time software installation."
            },

            // TOPIC 4: DIGITAL STRATEGY & VRIN/VRIO (IDs 131–175)
            {
                id: 131,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "What does the acronym VRIN stand for in Jay Barney's Resource-Based View of competitive advantage?",
                options: [
                    "Valuable, Resourceful, Innovative, and Non-substitutable",
                    "Valuable, Rare, Innovative, and Non-substitutable",
                    "Valuable, Rare, Inimitable, and Non-substitutable",
                    "Valuable, Resourceful, Inimitable, and Non-substitutable"
                ],
                answer: 2,
                explanation: "In the Resource-Based View (RBV), VRIN stands for Valuable, Rare, Inimitable, and Non-substitutable."
            },
            {
                id: 132,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A firm's proprietary digital capability is Valuable and Rare, yet Imitable by rivals and Non-substitutable. Under the VRIN framework, what competitive outcome results?",
                options: [
                    "Sustained Competitive Advantage protected over the long run",
                    "Competitive Parity yielding only industry-average returns",
                    "Competitive Disadvantage leading to below-average margins",
                    "Temporary Competitive Advantage until rivals replicate it"
                ],
                answer: 3,
                explanation: "In the VRIN framework, a resource that is Valuable and Rare—but Imitable—generates a Temporary Competitive Advantage until competitors imitate it."
            },
            {
                id: 133,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "What structural modification occurred when Barney's VRIN framework evolved into the VRIO framework?",
                options: [
                    "VRIN's Non-substitutability was replaced by VRIO's Organization",
                    "VRIO's Organization was replaced by VRIN's Non-substitutability",
                    "VRIN's Non-substitutability was replaced by VRIO's Opportunity",
                    "VRIO's Opportunity was replaced by VRIN's Non-substitutability"
                ],
                answer: 0,
                explanation: "When VRIN transitioned to VRIO, Non-substitutability was folded under Inimitability and replaced by Organization (whether the firm is structured to exploit the resource)."
            },
            {
                id: 134,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "How do Bharadwaj et al. (2013) define 'Digital Business Strategy'?",
                options: [
                    "A subordinate IT infrastructure plan focused strictly on reducing server hosting expenses",
                    "Organizational strategy formulated and executed via digital resources for differential value",
                    "A social media promotional calendar managed separately from core product operations",
                    "A compliance framework ensuring corporate portals satisfy web accessibility statutes"
                ],
                answer: 1,
                explanation: "Bharadwaj et al. (2013) define Digital Business Strategy as organizational strategy formulated and executed by leveraging digital resources to create differential value—fusing IT and business strategy."
            },
            {
                id: 135,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "How does the modern view of 'Digital Business Strategy' (Bharadwaj et al., 2013) differ from traditional 'IT Strategy'?",
                options: [
                    "Digital Business Strategy eliminates all physical assets and supply partnerships",
                    "Traditional IT Strategy gave CIOs exclusive authority over product pricing",
                    "IT is no longer a subordinate support function but fused into business strategy",
                    "Digital Business Strategy focuses solely on internal office hardware purchasing"
                ],
                answer: 2,
                explanation: "Historically, IT strategy was treated as a functional-level plan subordinate to business strategy; Bharadwaj et al. show that digital resources fuse IT and business strategy into one."
            },
            {
                id: 136,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "In the VRIN framework, if an online retailer deploys a standard cloud ERP system that is Valuable for operations, yet widely available to all rivals (not Rare), what outcome follows?",
                options: [
                    "Sustained Competitive Advantage — superior long-term economic rents",
                    "Competitive Disadvantage — immediate erosion of existing market share",
                    "Temporary Competitive Advantage — short-term monopoly pricing power",
                    "Competitive Parity — essential to compete without outperforming rivals"
                ],
                answer: 3,
                explanation: "A resource that is Valuable but not Rare confers Competitive Parity: it is necessary to operate effectively, but because competitors possess it too, it yields no superior advantage."
            },
            {
                id: 137,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "What competitive state results in the VRIN/VRIO framework when a resource fails the initial 'Valuable' test?",
                options: [
                    "Competitive Disadvantage",
                    "Competitive Parity",
                    "Temporary Competitive Advantage",
                    "Sustained Competitive Advantage"
                ],
                answer: 0,
                explanation: "If a resource fails to help a firm exploit opportunities or neutralize threats (not Valuable), maintaining it creates a Competitive Disadvantage."
            },
            {
                id: 138,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Within the 9 Digital Business Resources framework, how does 'Know-how / Expertise' differ from 'Technology'?",
                options: [
                    "Know-how is a tangible balance-sheet asset while Technology is a cultural norm",
                    "Know-how is tacit human capability while Technology consists of tools and systems",
                    "Know-how is bought off the shelf while Technology requires decades of history",
                    "Know-how applies only to physical plants while Technology applies only to apps"
                ],
                answer: 1,
                explanation: "Among the 9 Digital Business Resources, Technology refers to technical tools and software systems, whereas Know-how/Expertise is the human tacit skill needed to apply them."
            },
            {
                id: 139,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Which set accurately lists the components of the 9 Digital Business Resources classification?",
                options: [
                    "Patents, Trademarks, Copyrights, Secrets, Goodwill, Bonds, Equity, Cash, Stock",
                    "Suppliers, Buyers, Substitutes, Entrants, Rivalry, Price, Place, Product, Promo",
                    "Financial, Physical, Machines, HRM, Know-how, Culture, IP, Technology, Data",
                    "Empathy, Define, Ideate, Prototype, Test, Inspire, Scale, Pitch, Exit"
                ],
                answer: 2,
                explanation: "The 9 Digital Business Resources are: Financial, Physical, Machines/manufacturing, HRM, Know-how/expertise, Organizational culture, Intellectual Property (IP), Technology, and Data & data analytics."
            },
            {
                id: 140,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why does 'Social Complexity' make a firm's digital culture or cross-functional trust 'Inimitable' under VRIN?",
                options: [
                    "Social complexity is protected by twenty-year international utility patents",
                    "Competitors are legally barred from hiring managers away from rival firms",
                    "Socially complex cultures rely on encrypted software to conceal workflows",
                    "Interpersonal norms and tacit coordination cannot be bought or reverse-engineered"
                ],
                answer: 3,
                explanation: "Socially complex resources—such as deeply ingrained collaborative culture, reputation, and trust—cannot be easily copied or purchased on the open market."
            },
            {
                id: 141,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "What is 'Causal Ambiguity' as a barrier to imitation in the Resource-Based View?",
                options: [
                    "Rivals cannot pinpoint which specific combination of routines drives advantage",
                    "A firm's patent filings are drafted in deliberately obscure legal language",
                    "Customers are uncertain which parent brand owns a subsidiary product line",
                    "Financial auditors cannot trace revenue across international subsidiaries"
                ],
                answer: 0,
                explanation: "Causal ambiguity occurs when the link between a firm's underlying resources/routines and its sustained advantage is opaque to competitors, preventing exact replication."
            },
            {
                id: 142,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "How does 'Unique Historical Conditions' (path dependence) protect a digital platform's advantage?",
                options: [
                    "Historical archives hold exclusive copyrights over antique factory blueprints",
                    "Assets and network liquidity built in a specific era cannot be recreated later",
                    "Older enterprises automatically receive government tax credits based on age",
                    "Legacy software codebases execute faster than modern cloud microservices"
                ],
                answer: 1,
                explanation: "Path dependence means a firm acquired or built resources at a unique moment in time and space (e.g., early network effects or datasets) that rivals cannot recreate today."
            },
            {
                id: 143,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why is 'Data & Data Analytics' categorized separately from 'Technology' among the 9 Digital Business Resources?",
                options: [
                    "Data is a physical tangible asset while software technology is purely financial",
                    "Data analytics operates without human expertise or cloud compute infrastructure",
                    "Proprietary longitudinal datasets and models yield insights beyond generic tools",
                    "Technology depreciates annually while raw data never needs quality governance"
                ],
                answer: 2,
                explanation: "Rivals can often license similar cloud software tools, whereas proprietary, curated data ecosystems and predictive analytics models can be rare and inimitable."
            },
            {
                id: 144,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Which core function explains why organizations formulate a formal Digital Business Strategy?",
                options: [
                    "Eliminating the need to track shifting customer demands or rival moves",
                    "Guaranteeing that every digital product launch yields monopoly profits",
                    "Replacing cross-functional alignment with isolated departmental budgets",
                    "Setting direction, aligning units, cutting waste, and guiding daily trade-offs"
                ],
                answer: 3,
                explanation: "Strategy sets clear direction and common goals, reduces wasted time and capital, aligns departments, meets customer needs, and guides consistent daily decisions."
            },
            {
                id: 145,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "According to Bharadwaj et al. (2013), why is 'operational efficiency' alone (such as adopting best-practice cloud ERP) insufficient for sustained competitive advantage?",
                options: [
                    "Rivals quickly copy best practices, shifting rivalry to differential value",
                    "Operational efficiency raises marginal serving costs in digital platforms",
                    "Customers actively avoid firms offering faster or lower-cost digital tools",
                    "Regulators penalize companies whose operating margins exceed peer norms"
                ],
                answer: 0,
                explanation: "When competitors adopt the same operational best practices, efficiency becomes table stakes (competitive parity); sustained advantage requires creating unique 'differential value'."
            },
            {
                id: 146,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A media firm owns a Valuable, Rare, and Inimitable AI recommender engine, but internal turf wars stop product teams from deploying it in the flagship app. Under VRIO, what results?",
                options: [
                    "Sustained Competitive Advantage because the algorithm satisfies V, R, and I",
                    "Unrealized advantage because the firm lacks Organizational readiness ('O')",
                    "Competitive Disadvantage because the algorithm has zero customer value",
                    "Competitive Parity because competitors already own identical algorithms"
                ],
                answer: 1,
                explanation: "Under VRIO, even a Valuable, Rare, and Inimitable resource fails to produce Sustained Competitive Advantage if the firm is not Organized ('O') to exploit it."
            },
            {
                id: 147,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Which pair from the 9 Digital Business Resources represents 'Tangible' assets rather than 'Intangible' assets?",
                options: [
                    "Organizational culture and tacit employee problem-solving know-how",
                    "Brand reputation and proprietary trade-secret pricing algorithms",
                    "Financial capital and physical machines/manufacturing facilities",
                    "Intellectual property goodwill and cross-functional team trust"
                ],
                answer: 2,
                explanation: "Tangible resources are physical and financial assets (cash, buildings, servers, machines), whereas culture, know-how, IP, and data insights are intangible."
            },
            {
                id: 148,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why do 'Intangible Resources' (culture, know-how, IP, proprietary data) typically provide stronger Sustained Competitive Advantage than Tangible Resources?",
                options: [
                    "Intangibles require zero ongoing maintenance or managerial investment",
                    "Tangible assets are rarely used in digital platform business models",
                    "Intangibles can be replicated instantaneously across global branches",
                    "Intangibles are harder for competitors to observe, buy, or copy quickly"
                ],
                answer: 3,
                explanation: "Tangible assets can generally be acquired by any rival with sufficient capital, whereas intangible capabilities are embedded in history, culture, and tacit knowledge."
            },
            {
                id: 149,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "In the VRIN framework, what does the 'Non-substitutable' (N) criterion specifically test?",
                options: [
                    "Whether rivals can achieve the same outcome via a different resource",
                    "Whether the resource is owned by fewer than three firms in the market",
                    "Whether the resource boosts customer willingness-to-pay or cuts costs",
                    "Whether accounting systems track amortization on software licenses"
                ],
                answer: 0,
                explanation: "Non-substitutability assesses whether competitors can deploy a strategically equivalent alternative resource—even if they cannot copy the exact original resource."
            },
            {
                id: 150,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Bharadwaj et al. (2013) highlight four themes of Digital Business Strategy: Scope, Scale, Speed, and Sources of Value Creation. What does 'Scope' address?",
                options: [
                    "How many gigabytes of memory each employee workstation is provisioned",
                    "How digital strategy transcends firm and industry boundaries into ecosystems",
                    "How quickly support agents reply to customer tickets during weekends",
                    "How tightly a firm restricts its product catalog to one domestic region"
                ],
                answer: 1,
                explanation: "Scope examines how digital business strategy extends beyond traditional corporate boundaries, blurring industry lines and connecting multi-firm ecosystems."
            },
            {
                id: 151,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Under Bharadwaj et al.'s theme of 'Scale of Digital Business Strategy,' how do digital platforms scale differently from industrial manufacturers?",
                options: [
                    "By building proportionally larger factories for every ten percent user gain",
                    "By hiring linear ratios of manual clerks to process each added order",
                    "Via cloud elasticity, network effects, and near-zero marginal serving costs",
                    "By limiting platform membership to small regional trade cooperatives"
                ],
                answer: 2,
                explanation: "Digital scale leverages elastic cloud infrastructure, information abundance, and network effects where marginal serving costs fall as user volume expands."
            },
            {
                id: 152,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Under Bharadwaj et al.'s theme of 'Speed of Digital Business Strategy,' why is speed a core strategic capability?",
                options: [
                    "Speed allows firms to bypass financial auditing and legal compliance checks",
                    "High-speed broadband eliminates the need for clear market positioning",
                    "Speed ensures product roadmaps remain fixed across ten-year cycles",
                    "Digital markets demand rapid launches, real-time decisions, and orchestration"
                ],
                answer: 3,
                explanation: "Digital business strategy accelerates product launches, dynamic pricing/supply decisions, and network orchestration in fast-moving markets."
            },
            {
                id: 153,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A navigation app holds a proprietary driver telemetry dataset (Valuable, Rare, Inimitable via path dependence). However, a rival achieves equal routing accuracy using public satellite feeds and city sensors. Which VRIN criterion failed?",
                options: [
                    "Non-substitutability — an alternative resource yielded equivalent value",
                    "Valuable — live traffic routing data offers zero utility to commuters",
                    "Rare — competing startups already own identical driver telemetry logs",
                    "Organization — the firm failed to hire mobile interface designers"
                ],
                answer: 0,
                explanation: "Even though the rival could not copy the proprietary driver dataset directly, public satellite and municipal sensor feeds served as a strategic substitute—violating Non-substitutability."
            },
            {
                id: 154,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "How does 'Intellectual Property (IP)' function within the 9 Digital Business Resources?",
                options: [
                    "IP refers strictly to physical server racks and fiber cables owned by firms",
                    "Patents, copyrights, trademarks, and secrets protect intangibles from copying",
                    "IP measures the monthly cash liquidity held in corporate bank accounts",
                    "IP represents informal employee friendships built during team retreats"
                ],
                answer: 1,
                explanation: "Intellectual Property encompasses legal protections (patents, trademarks, copyrights, trade secrets) that safeguard intangible assets and raise barriers to imitation."
            },
            {
                id: 155,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why does 'strategy' act as an essential filter for saying 'No' in digital product management?",
                options: [
                    "Saying 'No' eliminates the need to interview customers or track rivals",
                    "Sound strategies forbid firms from updating existing software products",
                    "Clear boundaries stop teams from scattering capital on unfocused features",
                    "Strategic filters require rejecting profitable ecosystem partnerships"
                ],
                answer: 2,
                explanation: "Strategy is as much about choosing what NOT to do—concentrating scarce engineering and capital resources on coherent differential value."
            },
            {
                id: 156,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "In the VRIO framework, what elements make up the 'Organization' (O) pillar?",
                options: [
                    "The physical square footage of the firm's downtown headquarters building",
                    "The cumulative count of utility patents filed in foreign jurisdictions",
                    "The external vendor contracts used to procure standard office supplies",
                    "Reporting structures, control systems, and incentives aligned to capture value"
                ],
                answer: 3,
                explanation: "The 'O' in VRIO evaluates whether the firm's internal structure, processes, incentives, and culture are organized to fully capture value from its V-R-I resources."
            },
            {
                id: 157,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A luxury house possesses historic atelier craftsmanship (Know-how) and brand heritage (Culture/IP) that are Valuable, Rare, Inimitable, and Non-substitutable, backed by strong omnichannel governance. What is its VRIN/VRIO outcome?",
                options: [
                    "Sustained Competitive Advantage",
                    "Temporary Competitive Advantage",
                    "Competitive Parity",
                    "Competitive Disadvantage"
                ],
                answer: 0,
                explanation: "Satisfying all four VRIN/VRIO criteria (Valuable, Rare, Inimitable, Non-substitutable/Organized) produces a Sustained Competitive Advantage."
            },
            {
                id: 158,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Within the 9 Digital Business Resources, what does 'HRM (Human Resource Management)' contribute to digital strategy?",
                options: [
                    "Purchasing cloud server capacity from hyperscale hosting providers",
                    "Recruiting, developing, motivating, and retaining digital-ready talent",
                    "Filing utility patent applications with international patent offices",
                    "Operating automated warehouse conveyors and robotic sorting arms"
                ],
                answer: 1,
                explanation: "HRM encompasses recruiting, hiring, training, compensating, retaining, and motivating employees to execute strategic objectives."
            },
            {
                id: 159,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why can 'network effects' on a two-sided digital platform create a durable barrier to imitation under VRIN?",
                options: [
                    "Network effects are enforced via legal penalties against user switching",
                    "Network effects reduce cloud server bandwidth load as user volume rises",
                    "Each added user boosts platform value, making late-entrant replication costly",
                    "Network effects ensure platform software never needs security updates"
                ],
                answer: 2,
                explanation: "Direct and indirect network effects create self-reinforcing liquidity and path-dependent scale that late entrants cannot easily imitate without massive subsidies."
            },
            {
                id: 160,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "How does a clear Digital Business Strategy 'connect different departments' across an enterprise?",
                options: [
                    "It merges all functional units into one role with identical daily tasks",
                    "It restricts marketing teams from sharing customer insights with engineers",
                    "It replaces interdepartmental collaboration with annual PDF policy memos",
                    "It sets shared goals and metrics uniting marketing, IT, operations, and finance"
                ],
                answer: 3,
                explanation: "By aligning functional units around shared customer and digital value metrics, strategy bridges departmental silos."
            },
            {
                id: 161,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A retailer licenses a new AI pricing tool that boosts margins today (Valuable), and no rival uses it yet (Rare). However, the vendor sells the exact same SaaS tool to any competitor willing to pay. Under VRIN, this yields:",
                options: [
                    "Temporary Competitive Advantage until competitors adopt the same SaaS",
                    "Sustained Competitive Advantage because the retailer licensed it first",
                    "Competitive Parity because SaaS tools never improve retail margins",
                    "Competitive Disadvantage due to recurring monthly SaaS license fees"
                ],
                answer: 0,
                explanation: "Commercial SaaS tools can provide a Temporary Competitive Advantage to early movers, but because rivals can easily license the same tool, the advantage erodes."
            },
            {
                id: 162,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "In Bharadwaj et al. (2013), what do 'multisided revenue models' illustrate under the theme of Sources of Value Creation?",
                options: [
                    "Firms charge every customer an identical flat fee regardless of usage tier",
                    "Platforms capture value across interdependent user groups via novel mechanisms",
                    "Businesses rely solely on physical store markups to fund software R&D",
                    "Platforms eliminate commercial monetization in favor of state grants"
                ],
                answer: 1,
                explanation: "Digital business strategies unlock novel value-capture models—such as freemium tiers, ecosystem commissions, data insights, and multisided platform subsidies."
            },
            {
                id: 163,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why are 'Financial Resources' included in the 9 Digital Business Resources even when intangible capabilities drive differentiation?",
                options: [
                    "Financial capital alone is always Rare and Inimitable under VRIN",
                    "Cash reserves automatically generate proprietary behavioral datasets",
                    "Liquidity and capital access fund sustained R&D, talent, and scaling",
                    "Financial resources eliminate the need for strong organizational culture"
                ],
                answer: 2,
                explanation: "While cash itself is rarely inimitable, financial capacity enables firms to endure early platform losses, acquire strategic assets, and out-invest rivals."
            },
            {
                id: 164,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "What distinguishes 'Strategic Alignment' in legacy IT management from 'Strategic Fusion' in Bharadwaj et al.'s Digital Business Strategy?",
                options: [
                    "Alignment merges all units while fusion outsources IT to external vendors",
                    "Alignment applies only to startups while fusion applies only to utilities",
                    "Alignment targets revenue growth while fusion drops financial metrics",
                    "Alignment treats IT as separate from strategy while fusion merges them"
                ],
                answer: 3,
                explanation: "Traditional 'alignment' still viewed IT as a subordinate functional domain trying to match business strategy; 'fusion' treats digital as the core fabric of strategy."
            },
            {
                id: 165,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "An e-commerce leader integrates warehouse robotics (Machines), proprietary demand models (Data/Analytics), and a continuous-improvement ethos (Culture). Why is this resource bundle hard to copy?",
                options: [
                    "Interlocking resources create causal ambiguity and system-level synergy",
                    "Robotics vendors are contractually barred from supplying rival retailers",
                    "Warehouse automation eliminates human oversight and software tuning",
                    "Competitors cannot identify where physical fulfillment hubs are located"
                ],
                answer: 0,
                explanation: "Competitive advantage is strongest when complementary tangible and intangible resources (machines, proprietary data, know-how, and culture) reinforce one another in a tightly coupled bundle."
            },
            {
                id: 166,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "In VRIN analysis, what makes a resource or capability 'Valuable' (V)?",
                options: [
                    "It required a large capital expenditure from an enterprise IT vendor",
                    "It lets the firm exploit opportunities or neutralize threats to create value",
                    "It is controlled by fewer than five firms across the global economy",
                    "It cannot be substituted by any alternative software or work routine"
                ],
                answer: 1,
                explanation: "A resource is Valuable only if it enables the organization to conceive or implement strategies that improve efficiency, customer value, or competitive positioning."
            },
            {
                id: 167,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A telecom incumbent owns extensive underground fiber conduits (Physical resources) that would cost billions to excavate today. Which VRIN barrier primarily protects this asset from direct duplication?",
                options: [
                    "Causal ambiguity regarding how optical glass fibers transmit signals",
                    "Social complexity among field maintenance and installation crews",
                    "High capital cost and unique historical right-of-way path dependence",
                    "Non-substitutability against low-earth-orbit satellite broadband"
                ],
                answer: 2,
                explanation: "Physical infrastructure built over decades under unique municipal rights-of-way enjoys strong path-dependent cost barriers to imitation (though wireless/satellite may still pose substitution risks)."
            },
            {
                id: 168,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "How does a clear business strategy 'decrease wastage of time and money' in a digital enterprise?",
                options: [
                    "It eliminates all spending on user research, testing, and UX design",
                    "It freezes employee compensation regardless of company revenue growth",
                    "It outsources core product decisions to external advertising agencies",
                    "It focuses engineering and marketing budgets on validated priorities"
                ],
                answer: 3,
                explanation: "By defining clear target segments, value propositions, and priorities, strategy prevents teams from building unaligned features or pursuing contradictory initiatives."
            },
            {
                id: 169,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "Why does Bharadwaj et al. (2013) emphasize 'co-creation of value' across partner ecosystems in Digital Business Strategy?",
                options: [
                    "No single firm owns all capabilities, so platforms orchestrate partners",
                    "Co-creation lets platforms avoid corporate taxes on digital revenues",
                    "Partner ecosystems eliminate the need for internal quality assurance",
                    "Co-creation restricts end users from reviewing software updates"
                ],
                answer: 0,
                explanation: "Digital ecosystems rely on orchestrating external developers, partners, and users to co-create modular value that no single firm could build alone."
            },
            {
                id: 170,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Within the 9 Digital Business Resources, what does 'Physical Resources' encompass?",
                options: [
                    "Cloud machine-learning algorithms and customer segmentation models",
                    "Buildings, retail stores, warehouses, locations, and physical infrastructure",
                    "Employee tacit problem-solving skills and leadership coaching norms",
                    "Registered software trademarks and utility patent licensing contracts"
                ],
                answer: 1,
                explanation: "Physical resources include tangible real estate, stores, warehouses, data center buildings, and strategic geographic locations."
            },
            {
                id: 171,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "A cloud gaming firm builds a streaming architecture that is Valuable, Rare, and Inimitable via compression patents. However, console makers match its low-latency experience via local edge-caching hardware. Which VRIN outcome applies?",
                options: [
                    "Sustained Competitive Advantage because patents block hardware rivals",
                    "Competitive Disadvantage because cloud streaming uses network bandwidth",
                    "Temporary Competitive Advantage because edge-caching acts as a substitute",
                    "Competitive Parity because console makers share patents with startups"
                ],
                answer: 2,
                explanation: "Because local edge-caching delivers an equivalent low-latency experience without copying the patented compression algorithm, it serves as a substitute, limiting advantage to temporary."
            },
            {
                id: 172,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "What does 'Differential Value' signify in Bharadwaj et al.'s definition of Digital Business Strategy?",
                options: [
                    "Charging randomized prices to visitors based on web browser type",
                    "Computing the mathematical derivative of quarterly server depreciation",
                    "Mirroring competitor product roadmaps to match industry parity features",
                    "Creating distinct, superior value that sets the firm apart from rivals"
                ],
                answer: 3,
                explanation: "Differential value refers to unique, superior value creation enabled by digital resources that differentiates the firm from competitors rather than merely matching parity."
            },
            {
                id: 173,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "In the VRIO framework, what is the competitive implication if a resource is Valuable and Rare, yet Imitable, and the firm IS well Organized to exploit it?",
                options: [
                    "Temporary Competitive Advantage until rivals replicate the resource",
                    "Sustained Competitive Advantage across decades without further R&D",
                    "Competitive Disadvantage due to excessive organizational overhead",
                    "Competitive Parity because organization cannot offset lack of rarity"
                ],
                answer: 0,
                explanation: "Without Inimitability (I), effective Organization (O) enables the firm to capture a Temporary Competitive Advantage, which lasts until competitors imitate the resource."
            },
            {
                id: 174,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Medium",
                question: "Why is 'Organizational Culture' classified as one of the 9 Digital Business Resources?",
                options: [
                    "Organizational culture is a tangible asset booked under plant equipment",
                    "Shared values and agile norms shape how teams deploy digital tools",
                    "Culture can be purchased off the shelf from enterprise SaaS vendors",
                    "Organizational culture eliminates the need for strategic planning KPIs"
                ],
                answer: 1,
                explanation: "Culture—an intangible, socially complex resource—governs collaboration, experimentation, and execution speed across the enterprise."
            },
            {
                id: 175,
                topic: "Digital Strategy & VRIN/VRIO",
                difficulty: "Hard",
                question: "When combining VRIN/VRIO analysis with Business Model Canvas design, how do 'Key Resources' on the BMC relate to sustained competitive advantage?",
                options: [
                    "Listing standard cloud servers under Key Resources ensures high rents",
                    "The Business Model Canvas ignores resources to focus on ad channels",
                    "Key Resources drive lasting advantage only when they satisfy VRIN/VRIO",
                    "Key Resources must be tangible factories to sustain digital margins"
                ],
                answer: 2,
                explanation: "Evaluating BMC Key Resources through VRIN/VRIO distinguishes generic operational parity assets from rare, inimitable capabilities that sustain superior returns."
            }
        ];

window.DBM_PART1_QUESTIONS = QUESTIONS;
