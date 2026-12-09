// =========================================================================
// LUISS Study Hub — Digital Business Management (Part 2: IDs 176–350)
// =========================================================================
const QUESTIONS_PART2 = [
            // MODULE 1: BUSINESS MODEL CANVAS & SCALABILITY (IDs 176–220)
            {
                id: 176,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "How is a 'business model' defined in the Business Model Canvas framework?",
                options: [
                    "A functional IT roadmap detailing cloud migration schedules and API standards",
                    "The rationale of how an organization creates, delivers, and captures value",
                    "A legal incorporation charter specifying board voting rights and equity shares",
                    "A quarterly cash-flow forecast tracking accounts payable and tax liabilities"
                ],
                answer: 1,
                explanation: "A business model describes the overarching rationale of how an organization creates, delivers, and captures economic or social value across nine interconnected building blocks."
            },
            {
                id: 177,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why must a multisided digital platform distinguish between paying and non-paying customer segments on its Business Model Canvas?",
                options: [
                    "Non-paying users generate direct subscription fees while paying users provide ad inventory",
                    "Accounting rules prohibit recording free users under the Customers building block",
                    "Non-paying users often create network liquidity that attracts revenue-generating buyers",
                    "Paying segments require no value proposition once free users join the ecosystem"
                ],
                answer: 2,
                explanation: "In two-sided or freemium models, non-paying users are still vital Customers because their participation generates the engagement or data that paying segments monetize."
            },
            {
                id: 178,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "How does a 'Persona' differ from a broad demographic segment when designing the Customers block of the Business Model Canvas?",
                options: [
                    "A persona is an individual celebrity endorser hired to promote brand awareness",
                    "A persona is a raw SQL table listing every registered user's billing address",
                    "A persona eliminates qualitative user interviews in favor of macro GDP statistics",
                    "A persona is a fictional, research-backed profile capturing user behaviors and goals"
                ],
                answer: 3,
                explanation: "Personas are fictional, research-backed archetypes synthesized from real user data to represent specific behavioral patterns, motivations, pain points, and goals."
            },
            {
                id: 179,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A cloud infrastructure vendor pitches enterprise CIOs on migrating from on-premise servers to elastic cloud hosting so they avoid upfront hardware capital expenditure. Which Value Provided driver is primary?",
                options: [
                    "Cost reduction helping business clients lower infrastructure expenses",
                    "Brand or status signaling luxury prestige to retail end consumers",
                    "Aesthetic industrial design of physical server rack enclosures",
                    "Impulse retail convenience at neighborhood vending kiosks"
                ],
                answer: 0,
                explanation: "Helping enterprise clients eliminate expensive on-premise hardware and maintenance overhead exemplifies the 'Cost reduction' value driver."
            },
            {
                id: 180,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which pairing correctly matches a Value Provided driver with its real-world strategic mechanism?",
                options: [
                    "Brand or status — offering free international VoIP calls to cut telecom bills",
                    "Convenience — placing self-service pickup kiosks where shoppers already visit",
                    "Cost reduction — crafting iconic luxury handbags for high-status signaling",
                    "Design — undercutting rival grocery prices through bulk discount warehousing"
                ],
                answer: 1,
                explanation: "Placing self-service kiosks in convenient everyday locations (such as Redbox at grocery stores) saves customers time and trouble, delivering Convenience value."
            },
            {
                id: 181,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why did Apple's early iPod paired with the iTunes store exemplify 'Design' as a Value Provided pillar rather than pure hardware engineering?",
                options: [
                    "It offered the lowest retail price per gigabyte among all MP3 players",
                    "It relied exclusively on third-party physical CD retailers for distribution",
                    "It combined sleek industrial aesthetics with seamless end-to-end digital UX",
                    "It targeted enterprise data centers seeking bulk audio archiving tools"
                ],
                answer: 2,
                explanation: "Design value encompasses both physical product aesthetics and a frictionless, integrated user experience across hardware and digital software."
            },
            {
                id: 182,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "In the early days of mobile telephony, carriers heavily subsidized handsets to sign up new subscribers; once market penetration saturated, they shifted focus to loyalty tiers and data upsells. What does this illustrate?",
                options: [
                    "Customer Segments remain static throughout an industry's entire lifecycle",
                    "Channels replace Value Propositions once hardware prices fall to zero",
                    "Key Partners assume full ownership of carrier billing and brand identity",
                    "Customer Relationships evolve from acquisition toward retention and expansion"
                ],
                answer: 3,
                explanation: "The purpose of Customer Relationships evolves over time—shifting from aggressive customer acquisition in nascent markets to retention and increasing revenue per customer in mature markets."
            },
            {
                id: 183,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Which set accurately lists the five distinct functions performed by 'Channels' in the Business Model Canvas?",
                options: [
                    "Create awareness, help evaluate, enable purchase, deliver value, post-sale support",
                    "Source materials, manufacture goods, audit taxes, file patents, hire engineers",
                    "Segment buyers, set prices, draft contracts, manage payroll, hedge currency",
                    "Gather data, train models, deploy APIs, monitor uptime, patch vulnerabilities"
                ],
                answer: 0,
                explanation: "Channels connect the firm to customers across five sequential phases: (1) awareness, (2) evaluation, (3) purchase, (4) delivery, and (5) post-purchase satisfaction/support."
            },
            {
                id: 184,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "A software company publishes interactive product comparison calculators and free sandbox demos on its website to help prospects judge fit before buying. Which Channel function is this?",
                options: [
                    "Ensuring post-purchase satisfaction via warranty replacement workflows",
                    "Helping potential customers evaluate the company's value proposition",
                    "Delivering physical hardware components through regional freight hubs",
                    "Generating initial brand awareness among unaware mass-market audiences"
                ],
                answer: 1,
                explanation: "Comparison tools, reviews, and interactive demos serve the second Channel function: helping prospective buyers evaluate whether the value proposition meets their needs."
            },
            {
                id: 185,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "What are the two overarching structural categories of Revenue Streams in the Business Model Canvas?",
                options: [
                    "Tangible hardware markups and intangible goodwill amortization",
                    "Direct equity investments and government innovation research grants",
                    "One-time customer payments and recurring payments for ongoing value",
                    "Fixed warehouse depreciation and variable raw material expenditures"
                ],
                answer: 2,
                explanation: "Revenue Streams fall into two main categories: transaction revenues from one-time payments and recurring revenues from ongoing payments for continuous access or support."
            },
            {
                id: 186,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "How does a 'Service / Usage Fee' revenue model differ from a 'Subscription Fee' revenue model?",
                options: [
                    "Usage fees apply only to physical goods while subscriptions apply only to SaaS",
                    "Usage fees require annual contracts while subscriptions bill per single minute",
                    "Usage fees prohibit tiered pricing while subscriptions ban recurring billing",
                    "Usage fees scale with consumption volume while subscriptions grant continuous access"
                ],
                answer: 3,
                explanation: "Usage/service fees charge proportionally to actual consumption (e.g., per telecom minute, per parcel delivered, per ad click), whereas subscription fees charge a recurring rate for continuous access."
            },
            {
                id: 187,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which example illustrates a 'Usage / Service Fee' mechanism rather than a flat subscription?",
                options: [
                    "An ad network billing advertisers per verified clickthrough or impression",
                    "A streaming video service charging €12.99 monthly for unlimited viewing",
                    "A fitness club charging €50 per month for unrestricted gym entry",
                    "A digital newspaper charging an annual flat fee for full archive access"
                ],
                answer: 0,
                explanation: "Charging advertisers per clickthrough or exposure (like Google Ads) ties revenue directly to service usage rather than a flat periodic subscription."
            },
            {
                id: 188,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Under the 'Key Resources' building block of the Business Model Canvas, how would a specialized medical clinic's renowned surgeons and clinical researchers be classified?",
                options: [
                    "Physical resources tied to hospital real estate and surgical suites",
                    "Human resources providing specialized expertise and care delivery",
                    "Financial resources representing lines of credit and cash reserves",
                    "Intellectual resources consisting strictly of registered software patents"
                ],
                answer: 1,
                explanation: "Specialized doctors, researchers, and engineers are categorized under Human Resources within the BMC Key Resources block (e.g., Mayo Clinic)."
            },
            {
                id: 189,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which four resource categories compose the 'Key Resources' building block on the Business Model Canvas?",
                options: [
                    "Suppliers, Distributors, Regulators, and Complementors",
                    "Awareness, Evaluation, Purchase, and Delivery",
                    "Human, Physical, Intellectual, and Financial",
                    "Making, Selling, Supporting, and Outsourcing"
                ],
                answer: 2,
                explanation: "On the Business Model Canvas, Key Resources are grouped into four categories: Human, Physical, Intellectual, and Financial."
            },
            {
                id: 190,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "In the Business Model Canvas, 'Key Activities' are grouped into three broad operational categories: Making, Selling, and Supporting. Which task belongs to 'Supporting'?",
                options: [
                    "Writing production software code and assembling hardware prototypes",
                    "Running digital ad campaigns and educating prospects on product value",
                    "Designing industrial packaging and solving client engineering problems",
                    "Recruiting staff, managing bookkeeping, and handling administration"
                ],
                answer: 3,
                explanation: "Within BMC Key Activities, 'Making' covers production/design/delivery, 'Selling' covers promotion/customer education, and 'Supporting' covers hiring, bookkeeping, and administration."
            },
            {
                id: 191,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "A bridal boutique, a floral studio, and a wedding photographer agree to cross-promote each other's services and share opt-in client referrals. Which BMC block does this represent?",
                options: [
                    "Key Partners forming a complementary network to boost effectiveness",
                    "Cost Structure capturing fixed retail storefront lease expenses",
                    "Customer Segments dividing brides into mass and niche tiers",
                    "Revenue Streams monetizing one-time bridal gown alterations"
                ],
                answer: 0,
                explanation: "Strategic alliances and cross-promotion networks between non-competing firms serving overlapping customers belong to the Key Partners building block."
            },
            {
                id: 192,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why are 'Costs' positioned as the final building block after mapping Customers, Value, Channels, Relationships, Revenue, Resources, Activities, and Partners?",
                options: [
                    "Costs are irrelevant to digital startups until they reach unicorn valuation",
                    "Cost drivers emerge directly from the resources, activities, and partners chosen",
                    "Accounting rules prohibit estimating expenses before launching a website",
                    "Key Partners absorb all fixed and variable expenses in platform models"
                ],
                answer: 1,
                explanation: "The Cost Structure is derived logically from the Key Resources, Key Activities, and Key Partnerships required to deliver the value proposition."
            },
            {
                id: 193,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "What defines true 'Business Scalability' when a digital enterprise experiences a tenfold surge in customer demand?",
                options: [
                    "Hiring ten times as many support agents to maintain linear response times",
                    "Raising subscription prices tenfold to ration limited server bandwidth",
                    "Expanding output and capacity smoothly without sacrificing service quality",
                    "Outsourcing core software engineering to avoid fixed payroll liabilities"
                ],
                answer: 2,
                explanation: "A scalable business adapts and expands capacity to meet surging demand without degrading performance, efficiency, or customer experience."
            },
            {
                id: 194,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why is a digital subscription app inherently more scalable than a traditional physical goods manufacturer?",
                options: [
                    "Physical manufacturers incur zero variable material costs per unit produced",
                    "Digital apps require proportional factory expansion for every new subscriber",
                    "Physical goods never experience supply chain bottlenecks or storage limits",
                    "Digital replication carries near-zero marginal cost per additional user"
                ],
                answer: 3,
                explanation: "Once a digital platform is built, serving each additional subscriber incurs minimal marginal cost, whereas physical goods require recurring material, manufacturing, and shipping costs."
            },
            {
                id: 195,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which scenario illustrates 'Dedicated Personal Assistance' as a Customer Relationship type?",
                options: [
                    "Assigning a named private wealth advisor to manage one high-net-worth client",
                    "Providing an automated FAQ chatbot for self-service password resets",
                    "Hosting a public user forum where gamers troubleshoot bugs together",
                    "Sending automated monthly email receipts after subscription renewals"
                ],
                answer: 0,
                explanation: "Dedicated personal assistance assigns a specific representative to an individual client over an extended relationship (common in private banking and enterprise B2B)."
            },
            {
                id: 196,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A cloud accounting SaaS offers a free tier with basic invoicing to solo freelancers while charging mid-sized firms €99/month for multi-user payroll and tax automation. How do these segments interact on the BMC?",
                options: [
                    "The free segment creates a Competitive Disadvantage by inflating server costs",
                    "The free tier builds brand advocacy and an upgrade funnel to paid tiers",
                    "Both segments rely on identical dedicated account managers and pricing",
                    "The paid tier subsidizes physical retail stores for solo freelancers"
                ],
                answer: 1,
                explanation: "In freemium business models, the free customer segment drives viral adoption, feedback, and conversion pipeline into higher-margin paid tiers."
            },
            {
                id: 197,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Under BMC Key Activities, how does 'Selling' differ from 'Making'?",
                options: [
                    "Selling covers factory assembly while Making covers social media ads",
                    "Selling covers payroll accounting while Making covers legal compliance",
                    "Selling promotes and educates buyers while Making creates and delivers value",
                    "Selling manages supplier contracts while Making handles server hosting"
                ],
                answer: 2,
                explanation: "'Making' encompasses designing, manufacturing, developing, and delivering the offering, whereas 'Selling' encompasses promoting, advertising, and educating potential customers."
            },
            {
                id: 198,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A music-streaming startup relies on major record labels for catalog licensing (Key Partners) and pays royalties per stream (Cost Structure). Which business model risk does this create?",
                options: [
                    "Fixed costs remain completely independent of listener playback volume",
                    "The startup owns 100% of intellectual property across all streamed tracks",
                    "Zero marginal cost scaling applies automatically to licensed music tracks",
                    "High variable royalty costs limit margin expansion as streaming scales"
                ],
                answer: 3,
                explanation: "When variable licensing royalties scale linearly with usage and key partners hold concentrated catalog power, gross margins face structural pressure even as user counts grow."
            },
            {
                id: 199,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which Channel strategy gives a digital brand maximum control over customer data and margins, though often requiring higher upfront customer acquisition investment?",
                options: [
                    "Owned direct digital channels such as a proprietary web store and app",
                    "Indirect wholesale distribution through third-party big-box retailers",
                    "Franchised physical kiosks operated by independent regional licensees",
                    "Print catalog mailings distributed via external postal aggregators"
                ],
                answer: 0,
                explanation: "Owned direct channels (proprietary e-commerce site/app) retain full margin and first-party customer data, whereas partner channels trade margin for reach."
            },
            {
                id: 200,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why do successful Business Model Canvas practitioners treat the nine blocks as an interdependent system rather than isolated lists?",
                options: [
                    "Changing a customer segment or revenue model alters required channels and costs",
                    "Accounting regulations require all nine blocks to have identical euro budgets",
                    "Key Resources can never be shared across two distinct Value Propositions",
                    "Customer Relationships remain fixed regardless of Channel digital maturity"
                ],
                answer: 1,
                explanation: "The BMC is a systemic blueprint: altering one block (e.g., shifting from one-time sales to SaaS subscriptions) directly reshapes cash flows, support activities, and customer relationships."
            },
            {
                id: 201,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "What distinguishes a 'Cost-Driven' business model from a 'Value-Driven' business model on the Business Model Canvas?",
                options: [
                    "Cost-driven ignores customer segments while Value-driven ignores expenses",
                    "Cost-driven relies on luxury branding while Value-driven uses no-frills automation",
                    "Cost-driven minimizes price via lean operations while Value-driven prioritizes premium quality",
                    "Cost-driven operates exclusively online while Value-driven uses physical stores"
                ],
                answer: 2,
                explanation: "Cost-driven models (e.g., budget airlines) focus on lean cost structures and low prices, whereas value-driven models (e.g., luxury brands) focus on bespoke quality and status."
            },
            {
                id: 202,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A B2B legal-tech firm charges corporate law departments per contract analyzed by its AI engine rather than a flat seat license. Why might clients prefer this Revenue Stream?",
                options: [
                    "It guarantees unlimited contract reviews for zero variable expenditure",
                    "It transfers intellectual property ownership of the AI model to the client",
                    "It eliminates the need for post-purchase technical onboarding support",
                    "It aligns vendor fees directly with fluctuating client transaction volume"
                ],
                answer: 3,
                explanation: "Usage-based pricing lowers upfront commitment risk and matches costs to actual realized workload."
            },
            {
                id: 203,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which BMC element captures 'economies of scale' and 'economies of scope' within an enterprise?",
                options: [
                    "Cost Structure analyzing how unit costs behave as volume or breadth grows",
                    "Customer Segments grouping buyers by geographic region and income",
                    "Channels tracking post-purchase satisfaction ratings across touchpoints",
                    "Customer Relationships automating self-service knowledge base articles"
                ],
                answer: 0,
                explanation: "Economies of scale (cost per unit falling as output rises) and economies of scope (cost efficiencies from broader operations) are core characteristics of the Cost Structure block."
            },
            {
                id: 204,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A mobility startup owns zero vehicles, instead operating a peer-to-peer car-sharing app that takes a 20% commission per booking. How does this asset-light design affect scalability?",
                options: [
                    "Fleet depreciation costs rise proportionally with every new city launched",
                    "Supply expands rapidly via partner assets without heavy balance-sheet capex",
                    "The platform eliminates all trust, insurance, and digital matching costs",
                    "Customer acquisition costs fall to zero once the app is published online"
                ],
                answer: 1,
                explanation: "Leveraging external Key Partners/users to supply physical assets avoids heavy capital expenditure, enabling faster geographic scaling."
            },
            {
                id: 205,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "In the Business Model Canvas, what is the primary purpose of 'post-purchase support' within the Channels block?",
                options: [
                    "Generating initial brand awareness among cold prospects via display ads",
                    "Negotiating raw material bulk discounts with upstream manufacturers",
                    "Ensuring ongoing customer satisfaction through onboarding, returns, and help",
                    "Filing quarterly corporate income tax statements with national authorities"
                ],
                answer: 2,
                explanation: "The fifth Channel function ensures post-purchase customer satisfaction via onboarding, troubleshooting, warranties, and returns."
            },
            {
                id: 206,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why can an over-reliance on a single dominant distribution channel (e.g., 95% of traffic coming from one search engine or app store) threaten a digital business model?",
                options: [
                    "Single channels eliminate all variable customer acquisition expenses",
                    "App stores legally guarantee permanent top search placement for incumbents",
                    "Owning a single channel automatically satisfies VRIN inimitability tests",
                    "Algorithm or fee changes by the gatekeeper can abruptly erode margins and reach"
                ],
                answer: 3,
                explanation: "Channel concentration exposes the business model to sudden platform policy shifts, fee hikes, or algorithm changes outside the firm's control."
            },
            {
                id: 207,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which of the following is an 'Intellectual' Key Resource on the Business Model Canvas?",
                options: [
                    "Proprietary recommendation algorithms, brand trademarks, and customer databases",
                    "Automated robotic assembly arms and regional fulfillment warehouses",
                    "Revolving bank credit facilities and venture capital cash reserves",
                    "On-site clinical physicians and specialized biomedical laboratory staff"
                ],
                answer: 0,
                explanation: "Intellectual resources include brands, proprietary knowledge, patents, copyrights, software systems, and curated customer databases."
            },
            {
                id: 208,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "How does a 'Niche Market' Customer Segment strategy shape the rest of a firm's Business Model Canvas compared to a 'Mass Market' strategy?",
                options: [
                    "Niche models rely on standardized mass-media ads and generic self-service",
                    "Niche models tailor value propositions, channels, and relationships to specialized needs",
                    "Niche models eliminate Key Partners to maximize vertical manufacturing scale",
                    "Niche models require zero customer research because buyer preferences are uniform"
                ],
                answer: 1,
                explanation: "Niche market models align the entire canvas—value proposition, specialized channels, and tailored relationships—around the specific requirements of a focused segment."
            },
            {
                id: 209,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "What does 'willingness to pay' determine when designing the Revenue Streams block?",
                options: [
                    "The minimum statutory wage paid to warehouse fulfillment personnel",
                    "The depreciated book value of physical office buildings and servers",
                    "The pricing mechanism and tier structure each customer segment accepts",
                    "The total number of patents filed by upstream component suppliers"
                ],
                answer: 2,
                explanation: "Understanding what value each segment is truly willing to pay for—and how they prefer to pay—guides effective revenue stream and pricing design."
            },
            {
                id: 210,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A cloud storage startup scales from 10,000 to 5,000,000 users, yet its customer support ticket backlog explodes and app latency degrades sharply. Which scalability dimension failed?",
                options: [
                    "Top-line customer acquisition demand across digital marketing channels",
                    "One-time hardware sales revenue per enterprise data center client",
                    "Intellectual property registration of the startup's brand trademark",
                    "Operational and technical capacity to grow without sacrificing quality"
                ],
                answer: 3,
                explanation: "True scalability requires growing volume and capacity without sacrificing service quality, performance, or customer experience."
            },
            {
                id: 211,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which strategic motivation explains why firms form 'Key Partnerships' for optimization and economy of scale?",
                options: [
                    "Sharing infrastructure or outsourcing non-core tasks to lower unit costs",
                    "Eliminating all customer segments to focus solely on internal R&D",
                    "Preventing customers from evaluating competing product alternatives",
                    "Replacing digital software products with manual paper workflows"
                ],
                answer: 0,
                explanation: "Optimization and economy-of-scale partnerships allow firms to share infrastructure or outsource non-core activities rather than owning everything alone."
            },
            {
                id: 212,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "When an enterprise software firm shifts from perpetual one-time license fees to annual cloud subscriptions, what short-term financial effect typically occurs on its Revenue Streams?",
                options: [
                    "Upfront cash inflows surge immediately while recurring revenue vanishes",
                    "Initial cash inflows dip before compounding into predictable recurring streams",
                    "Customer lifetime value falls to zero due to annual renewal friction",
                    "Variable manufacturing costs double for every digital seat provisioned"
                ],
                answer: 1,
                explanation: "Transitioning from large upfront perpetual licenses to smaller recurring subscriptions initially lowers short-term cash receipts ('the fish curve') before building higher, predictable lifetime revenue."
            },
            {
                id: 213,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which Customer Relationship mechanism leverages peer users to help one another solve problems and generate content?",
                options: [
                    "Dedicated personal account executives assigned to individual accounts",
                    "Automated transactional checkout receipts with zero user interaction",
                    "Online user communities fostering peer support and shared insights",
                    "Cold outbound telemarketing calls targeting prospective enterprise buyers"
                ],
                answer: 2,
                explanation: "Communities enable users to exchange knowledge, solve peer issues, and deepen engagement around the brand."
            },
            {
                id: 214,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A meal-kit delivery company faces high customer churn because busy professionals dislike chopping ingredients on weeknights, so it launches pre-cooked 3-minute gourmet meals. Which BMC block is primarily pivoted?",
                options: [
                    "Cost Structure by eliminating cold-chain refrigerated delivery vans",
                    "Key Partners by replacing organic farms with software cloud vendors",
                    "Revenue Streams by switching from subscriptions to ad-supported media",
                    "Value Provided by shifting toward greater time-saving convenience"
                ],
                answer: 3,
                explanation: "Redesigning the product from raw meal kits to ready-to-heat gourmet meals directly upgrades the Value Provided (Convenience) to solve customer friction."
            },
            {
                id: 215,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Why is 'Co-creation' classified under Customer Relationships on the Business Model Canvas?",
                options: [
                    "It actively engages customers in designing or reviewing value with the firm",
                    "It automates warehouse barcode scanning using self-guided mobile robots",
                    "It calculates fixed depreciation expenses across corporate real estate",
                    "It restricts product access exclusively to institutional shareholders"
                ],
                answer: 0,
                explanation: "Co-creation moves beyond traditional vendor-buyer transactions by inviting customers to contribute reviews, designs, or content that co-create value."
            },
            {
                id: 216,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "In platform business models, what is 'cross-subsidization' across Customer Segments?",
                options: [
                    "Charging every user group identical fees regardless of price sensitivity",
                    "Pricing one side free or discounted to attract the high-paying side",
                    "Eliminating all marketing spend once initial beta users sign up",
                    "Divesting profitable business units to fund legacy physical factories"
                ],
                answer: 1,
                explanation: "Cross-subsidization lowers or eliminates fees for a price-sensitive or network-building segment (e.g., diners or readers) to attract a lucrative segment (e.g., restaurants or advertisers)."
            },
            {
                id: 217,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "Which activity falls under 'Making' in the Business Model Canvas Key Activities framework?",
                options: [
                    "Running paid search campaigns and hosting product webinars",
                    "Processing employee payroll and auditing quarterly tax filings",
                    "Designing software architecture, coding features, and solving problems",
                    "Negotiating co-marketing discounts with external retail partners"
                ],
                answer: 2,
                explanation: "'Making' includes manufacturing, designing, developing software, solving client problems, and delivering core value."
            },
            {
                id: 218,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "Why do digital marketplaces often fail early on if they focus solely on acquiring sellers without simultaneously building buyer demand?",
                options: [
                    "Sellers prefer paying high listing fees even when zero buyers visit",
                    "Buyers automatically join any platform that hosts empty storefront pages",
                    "Channels only function after physical warehouses are fully stocked",
                    "Two-sided value depends on balanced liquidity across both interdependent sides"
                ],
                answer: 3,
                explanation: "On a two-sided platform, the Value Proposition for sellers depends on active buyers (and vice versa)—requiring synchronized chicken-and-egg liquidity."
            },
            {
                id: 219,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Medium",
                question: "How do 'Fixed Costs' differ from 'Variable Costs' in a Business Model Canvas Cost Structure?",
                options: [
                    "Fixed costs stay constant regardless of output while variable costs scale with volume",
                    "Fixed costs apply only to digital startups while variable costs apply to factories",
                    "Fixed costs fluctuate daily with website clicks while variable costs never change",
                    "Fixed costs represent customer subscription revenues while variable costs are taxes"
                ],
                answer: 0,
                explanation: "Fixed costs (such as salaries and rent) remain stable across output levels, whereas variable costs (such as raw materials or payment processing fees) vary proportionally with volume."
            },
            {
                id: 220,
                topic: "Business Model Canvas & Scalability",
                difficulty: "Hard",
                question: "A luxury fashion house restricts online sales to its own flagship website rather than discounting on mass marketplaces, preserving exclusivity and high margins. Which BMC blocks are intentionally aligned?",
                options: [
                    "Cost-driven structure, mass-market segment, and indirect discount channels",
                    "Brand/status value, niche affluent segment, and selective owned channels",
                    "Usage-fee pricing, open-source partnerships, and self-service support",
                    "Low-end disruption, crowdsourced design, and physical kiosk delivery"
                ],
                answer: 1,
                explanation: "Maintaining Brand/Status value for an affluent niche requires selective, brand-controlled Channels rather than mass-market discounting."
            },

            // MODULE 2: DIGITAL OPERATIONS & SUPPLY CHAINS (IDs 221–265)
            {
                id: 221,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Medium",
                question: "Which four foundational pillars define Operations Management in a digital enterprise?",
                options: [
                    "Awareness, Evaluation, Purchase, and Post-Purchase Support",
                    "Valuable, Rare, Inimitable, and Organizational Alignment",
                    "Processes, Planning, People, and Strategic Alignment",
                    "Empathy, Ideation, Prototyping, and Market Commercialization"
                ],
                answer: 2,
                explanation: "Operations Management designs, plans, coordinates, and improves activities across four pillars: Processes, Planning, People, and Strategy."
            },
            {
                id: 222,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "What is the primary operational limitation of a Material Requirements Planning (MRP) system even when its software logic is properly configured?",
                options: [
                    "MRP systems cannot calculate component lead times across multi-tier suppliers",
                    "MRP software legally prohibits firms from holding safety stock inventory",
                    "MRP eliminates human planners from reviewing supplier delivery schedules",
                    "Inaccurate inventory records or flawed demand forecasts corrupt output plans"
                ],
                answer: 3,
                explanation: "MRP calculates what materials are needed, how much, and when—making it highly vulnerable to 'garbage-in, garbage-out' errors from inaccurate stock counts or demand forecasts."
            },
            {
                id: 223,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Medium",
                question: "How does Radio-Frequency Identification (RFID) improve retail operations compared to traditional optical barcodes?",
                options: [
                    "RFID tags track individual items wirelessly without requiring line-of-sight scans",
                    "RFID tags eliminate all hardware reader costs and data privacy governance",
                    "RFID tags manufacture garments automatically inside regional distribution hubs",
                    "RFID tags replace customer payment cards at self-service checkout kiosks"
                ],
                answer: 0,
                explanation: "RFID uses radio waves to identify and track tagged items rapidly without direct line-of-sight (used by retailers like Zara), though it entails tag cost, integration, and privacy considerations."
            },
            {
                id: 224,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "In the four-stage evolution of work from manual labor to smart factories, what distinguishes Stage 3 ('Automated') from Stage 4 ('Connected')?",
                options: [
                    "Stage 3 uses human hand tools while Stage 4 introduces steam-powered machinery",
                    "Stage 3 runs programmed tasks while Stage 4 adds real-time data and cobots",
                    "Stage 3 relies on cloud AI analytics while Stage 4 returns to manual assembly",
                    "Stage 3 eliminates safety cages while Stage 4 isolates all robots behind walls"
                ],
                answer: 1,
                explanation: "The four stages progress from (1) Manual → (2) Mechanised → (3) Automated (machines run programmed tasks) → (4) Connected (data, software, and cobots collaborate in real time)."
            },
            {
                id: 225,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "Which statement accurately captures the operational reality of Collaborative Robots ('Cobots') in modern workplaces?",
                options: [
                    "Every industrial robotic arm is automatically a cobot once connected to Wi-Fi",
                    "Cobots eliminate all workplace injury risks without requiring safety checks",
                    "Not every robot is a cobot, and shared workspaces still require safety assessment",
                    "Cobots operate strictly inside locked cages isolated from human technicians"
                ],
                answer: 2,
                explanation: "A cobot is specifically engineered to work alongside humans in a shared workspace, but 'collaborative does not mean risk-free'—each task still requires formal safety risk assessment."
            },
            {
                id: 226,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Medium",
                question: "Which drone architecture is best suited for close-range visual inspection of wind turbines and stationary aerial photography?",
                options: [
                    "Fixed-wing aircraft requiring long runway takeoffs and high cruising speeds",
                    "Submersible autonomous vessels designed for deep-sea pipeline inspection",
                    "Heavy rail-guided gantry cranes operating inside automated container ports",
                    "Multirotor drones capable of vertical takeoff, hovering, and agile maneuvering"
                ],
                answer: 3,
                explanation: "Multirotor drones excel at hovering and precision maneuvering for inspections and photography, whereas fixed-wing drones suit wide-area mapping and hybrids suit longer-range delivery."
            },
            {
                id: 227,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "Why has 'last-mile delivery' traditionally been the most expensive and challenging leg of e-commerce fulfillment?",
                options: [
                    "Individual dispersed drop-offs create high unit labor, fuel, and routing costs",
                    "Bulk container shipping across oceans consumes 90% of parcel transit time",
                    "Automated warehouse sorting robots cannot handle packages under five kilograms",
                    "Consumers refuse to accept home deliveries during weekday business hours"
                ],
                answer: 0,
                explanation: "The last mile—moving individual parcels from a local hub to dispersed residential doorsteps—lacks bulk consolidation economies, driving high cost and complexity."
            },
            {
                id: 228,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "In retail drone delivery partnerships (such as Walmart + Wing), why do drones complement rather than completely replace conventional delivery vans?",
                options: [
                    "Drones travel slower than urban delivery vans in congested city traffic",
                    "Strict payload weight, battery range, weather, and airspace limits constrain orders",
                    "Drones require human couriers to ride onboard for residential drop-offs",
                    "Aviation laws permanently ban drone flights over suburban neighborhoods"
                ],
                answer: 1,
                explanation: "While drones deliver small urgent items rapidly, payload limits, battery life, weather sensitivity, privacy, and airspace rules prevent them from replacing vans for heavy or bulk orders."
            },
            {
                id: 229,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Medium",
                question: "In supply chain management, what flows 'upstream' versus 'downstream' across the network?",
                options: [
                    "Finished goods flow upstream to buyers while raw minerals flow downstream",
                    "Payments flow strictly downstream while physical parcels flow strictly upstream",
                    "Goods move downstream toward customers while demand info and payments flow upstream",
                    "Only Tier-1 suppliers exchange data while Tier-2 suppliers remain disconnected"
                ],
                answer: 2,
                explanation: "Materials and finished products flow downstream from raw suppliers to end consumers, while orders, demand signals, returns, and payments flow upstream."
            },
            {
                id: 230,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "An apparel brand audits its Tier-1 sewing factories and finds clean conditions, yet later discovers forced labor in Tier-3 cotton spinning mills. Which Digital Supply Chain challenge does this illustrate?",
                options: [
                    "Technical interoperability issues between cloud ERP and barcode scanners",
                    "Cultural language barriers in consumer-facing mobile e-commerce apps",
                    "Climate flooding risks disrupting coastal container shipping terminals",
                    "Ethical opacity across hidden lower-tier upstream supply chain partners"
                ],
                answer: 3,
                explanation: "Ethical supply chain challenges frequently hide in Tier-2 and Tier-3 upstream sub-suppliers beyond direct Tier-1 contractual visibility."
            },
            {
                id: 231,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "What is the correct sequence of the 5-step Supply-Chain Mapping method?",
                options: [
                    "Define boundaries → Identify Tier 1 → Trace Tier 2/3 → Connect flows → Test risks",
                    "Identify Tier 3 → Define product → Patch firewalls → Launch ads → Audit taxes",
                    "Connect flows → Test risks → Define boundaries → Identify Tier 1 → Trace Tier 2",
                    "Trace Tier 2/3 → Connect flows → Identify Tier 1 → Define product → Close plants"
                ],
                answer: 0,
                explanation: "Supply-chain mapping follows five structured steps: (1) Define product/boundaries, (2) Identify Tier 1, (3) Trace Tier 2 & 3 upstream, (4) Connect arrows for goods/info/locations, and (5) Test & update risks."
            },
            {
                id: 232,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Medium",
                question: "Why do global technology firms like Apple map multi-tier supply chains spanning over 60 countries under the principle 'You cannot manage a risk you cannot see'?",
                options: [
                    "To eliminate all external suppliers in favor of single-factory production",
                    "To gain visibility, resilience, ethical oversight, compliance, and performance",
                    "To publish proprietary supplier pricing formulas to rival phone makers",
                    "To avoid complying with environmental and labor reporting regulations"
                ],
                answer: 1,
                explanation: "Companies map supply chains for five core reasons: Visibility, Resilience (spotting single-source bottlenecks), Ethics, Regulatory Compliance, and Operational Performance."
            },
            {
                id: 233,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "How does the 'Virtual Value Chain' create value alongside the traditional 'Physical Value Chain'?",
                options: [
                    "It replaces physical raw materials entirely with virtual reality simulations",
                    "It eliminates warehousing by shipping products via high-speed fiber cables",
                    "It transforms raw operational data into actionable forecasts and stock plans",
                    "It restricts suppliers from viewing real-time point-of-sale demand signals"
                ],
                answer: 2,
                explanation: "While the physical value chain moves physical goods (Source → Make → Transport → Sell), the virtual value chain creates value from information across five data activities."
            },
            {
                id: 234,
                topic: "Digital Operations & Supply Chains",
                difficulty: "Hard",
                question: "Which sequence lists the five information activities of the Virtual Value Chain in exact order?",
                options: [
                    "Distribute → Synthesise → Select → Organise → Gather",
                    "Organise → Distribute → Gather → Synthesise → Select",
                    "Select → Gather → Organise → Distribute → Synthesise",
                    "Gather → Organise → Select → Synthesise → Distribute",
            ],
            answer: 3,
            explanation: "The Virtual Value Chain follows five sequential information activities: Gather, Organise, Select, Synthesise, and Distribute.",
            },
            {
                id: 235,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "How does Customer Experience Management (CXM) fundamentally differ from Customer Relationship Management (CRM) in its operational scope and orientation?",
                options: [
                    "CXM manages emotional perceptions across every brand touchpoint, whereas CRM analyzes data across sales and service touchpoints",
                    "CXM tracks post-purchase retention metrics through automated software, whereas CRM maps emotional journeys prior to purchase",
                    "CXM optimizes internal logistics and fulfillment speed, whereas CRM coordinates omnichannel advertising and brand awareness",
                    "CXM segments buyers strictly by demographic profitability, whereas CRM evaluates sensory responses during product consumption"
                ],
                answer: 0,
                explanation: "CRM is system- and data-oriented, focusing on revenue and retention across sales and service touchpoints. CXM is emotion- and experience-oriented, designing satisfaction, loyalty, and advocacy across all brand touchpoints."
            },
            {
                id: 236,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "A consumer realizes their home Wi-Fi router is failing and immediately searches online comparison blogs before noticing any specific brand ad. Which stage does this represent?",
                options: [
                    "The Zero Moment of Truth (ZMOT), where a problem triggers online information hunting",
                    "The First Moment of Truth (FMOT), where initial product contact shapes brand perception",
                    "The Second Moment of Truth (SMOT), where ongoing product usage builds brand familiarity",
                    "The Third Moment of Truth (TMOT), where user reviews generate awareness for new buyers"
                ],
                answer: 0,
                explanation: "The Zero Moment of Truth (ZMOT) occurs when a problem arises in the customer's mind and they go online to search for or learn about possible solutions prior to direct brand contact."
            },
            {
                id: 237,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Which sequence accurately distinguishes the First, Second, and Third Moments of Truth along a customer's lifecycle?",
                options: [
                    "Initial direct contact with the product → ongoing lifetime usage experience → sharing feedback that sparks others' ZMOTs",
                    "Online search for problem solutions → initial physical store inspection → post-purchase warranty and loyalty enrollment",
                    "Exposure to targeted social media ads → checkout conversion on mobile → automated chatbot troubleshooting after delivery",
                    "Peer recommendation on review forums → comparative price evaluation → repeat subscription renewal over multiple years"
                ],
                answer: 0,
                explanation: "FMOT is the first direct contact and impression of the product; SMOT is the ongoing lifetime relationship and sensory/cognitive experience with it; TMOT is sharing experiences with others, creating new ZMOTs."
            },
            {
                id: 238,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "In Customer Experience (CX) theory, how do the cognitive and emotional elements of an offering differ in the value they deliver?",
                options: [
                    "Cognitive elements deliver utilitarian value rooted in functional usefulness, whereas emotional elements deliver hedonistic value rooted in desired feelings",
                    "Cognitive elements reflect subconscious sensory reactions to store aesthetics, whereas emotional elements reflect rational price-to-quality calculations",
                    "Cognitive elements are controlled entirely by the customer during consumption, whereas emotional elements are dictated solely by packaging design",
                    "Cognitive elements apply exclusively to digital software subscriptions, whereas emotional elements apply strictly to physical luxury merchandise"
                ],
                answer: 0,
                explanation: "Cognitive CX elements involve conscious reasoning and a utilitarian approach ('I buy what I need' for usefulness), whereas emotional elements reflect a hedonistic approach ('I buy what I want' for satisfaction during use)."
            },
            {
                id: 239,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Within the five elements of Customer Experience, which example best illustrates the 'physical' element rather than the 'sensorial' or 'social' elements?",
                options: [
                    "The spatial layout of a consultancy office and the speed of next-day delivery",
                    "The ambient background music and signature scent inside a flagship boutique",
                    "The peer recognition gained from carrying an eco-certified reusable bottle",
                    "The logical comparison of technical specifications on an electronics website"
                ],
                answer: 0,
                explanation: "Physical CX elements refer to manmade, firm-controllable surroundings and infrastructure such as shopping platform usability, next-day delivery, and the spatial layout of an office."
            },
            {
                id: 240,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Customer Experience (CX) is conceptualized as a dual interaction between firm-controlled and customer-controlled factors. Which pairing captures this duality?",
                options: [
                    "A response to managerial stimuli (such as packaging and pricing) combined with a reaction to consumption when using the offering",
                    "A response to external macroeconomic trends combined with a reaction to automated supply-chain replenishment schedules",
                    "A response to competitor discounting strategies combined with a reaction to internal employee keystroke monitoring systems",
                    "A response to regulatory compliance audits combined with a reaction to third-party logistics carrier route optimization"
                ],
                answer: 0,
                explanation: "CX arises both as a response to managerial stimuli controlled by the business (brand names, packaging, advertising, pricing) and as a reaction to consumption controlled by the customer when using the product or service."
            },
            {
                id: 241,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "A shopper visits a flagship electronics store to test the weight and screen brightness of a laptop, then orders the same model on a marketplace app for a lower price. What is this behavior called?",
                options: [
                    "Showrooming, which involves inspecting goods in physical stores before purchasing online",
                    "Webrooming, which involves researching specifications online before purchasing in physical stores",
                    "Crowdsourcing, which involves soliciting peer evaluations before selecting a retail vendor",
                    "Disintermediation, which involves bypassing retail distributors to buy directly from factories"
                ],
                answer: 0,
                explanation: "Showrooming occurs when customers visit physical stores to examine products and then buy them online, whereas webrooming is researching online before buying offline."
            },
            {
                id: 242,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "A consumer compares skincare ingredients and reads verified reviews on a brand's mobile app before walking into a local pharmacy to buy the cream immediately. Which phygital behavior is this?",
                options: [
                    "Webrooming, where online research precedes an offline in-store purchase",
                    "Showrooming, where an offline store visit precedes an online checkout",
                    "Tokenism, where superficial digital engagement replaces genuine product value",
                    "Subversion, where buyers covertly undermine a retailer's omnichannel pricing"
                ],
                answer: 0,
                explanation: "Webrooming describes the phygital behavior of looking up and evaluating products online before completing the purchase in a physical store."
            },
            {
                id: 243,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "In the Phygital CX Framework, driving forces represent perceived customer gains split into extrinsic and intrinsic categories. Which pairing correctly classifies these driving forces?",
                options: [
                    "Extrinsic includes economic efficiency and social esteem; intrinsic includes hedonism and altruism",
                    "Extrinsic includes playfulness and spiritual ethics; intrinsic includes price discounts and functional speed",
                    "Extrinsic includes in-store staff assistance and QR codes; intrinsic includes automated self-checkout kiosks",
                    "Extrinsic includes sociability and ease of use; intrinsic includes sensory stimulation and emotional affect"
                ],
                answer: 0,
                explanation: "In the Phygital CX Framework, extrinsic driving forces comprise Economic (efficiency/excellence) and Social (status/esteem) gains, while intrinsic driving forces comprise Hedonism (playfulness/aesthetics) and Altruism (ethics/spirituality)."
            },
            {
                id: 244,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Within the Phygital CX Framework, how are 'Connectors' categorized across the customer purchase journey?",
                options: [
                    "Media (promotional stimuli), Digital (devices and tech), Physical (in-store personalization), and Human (staff members)",
                    "Awareness (search ads), Evaluation (comparison tables), Purchase (payment gateways), and Support (return portals)",
                    "Cognitive (utilitarian logic), Emotional (hedonic desire), Sensorial (five senses), and Social (peer context)",
                    "Practicality (functional fit), Technicality (ease of use), Immersivity (playful fun), and Affectivity (emotional impact)"
                ],
                answer: 0,
                explanation: "Connectors in the Phygital CX Framework are the touchpoints experienced during purchasing: Media, Digital, Physical, and Human connectors, each capable of creating positive or negative CX."
            },
            {
                id: 245,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Which set lists the six value-creating pillars of the Phygital CX Framework?",
                options: [
                    "Practicality, Sociability, Immersivity, Technicality, Sensoriality, and Affectivity",
                    "Visibility, Resilience, Ethics, Compliance, Performance, and Traceability",
                    "Empathy, Integrative thinking, Optimism, Experimentalism, Collaboration, and Iteration",
                    "Participation, Citizenship, Advocacy, Tolerance, Defiance, and Subversion"
                ],
                answer: 0,
                explanation: "The six value-creating pillars of Phygital CX are Practicality (functional needs), Sociability (social interaction), Immersivity (fun), Technicality (ease of use), Sensoriality (senses), and Affectivity (emotions)."
            },
            {
                id: 246,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "In the Phygital CX Framework, what distinguishes the 'Technicality' pillar from the 'Practicality' pillar?",
                options: [
                    "Technicality measures the ease of using the phygital interface, whereas Practicality measures how well the offering meets functional needs",
                    "Technicality measures hardware manufacturing durability, whereas Practicality measures post-purchase subscription renewal rates",
                    "Technicality measures emotional immersion during virtual try-ons, whereas Practicality measures social status among peer groups",
                    "Technicality measures backend ERP database integration, whereas Practicality measures employee adherence to design directives"
                ],
                answer: 0,
                explanation: "Technicality captures ease of use of the digital/phygital tools, while Practicality refers to meeting the customer's underlying functional needs."
            },
            {
                id: 247,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "According to the BICK framework for Augmented Reality (AR) in customer experience, what four strategic functions does AR serve?",
                options: [
                    "Branding the business, and Inspiring, Convincing, and Keeping customers",
                    "Benchmarking rivals, and Integrating, Customizing, and Monetizing data",
                    "Broadcasting challenges, and Ideating, Crowdsourcing, and Launching prototypes",
                    "Bundling resources, and Inspecting, Certifying, and Recycling hardware"
                ],
                answer: 0,
                explanation: "The BICK framework outlines that Augmented Reality is used for Branding the business and for Inspiring, Convincing, and Keeping customers."
            },
            {
                id: 248,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "How does a 'Digital Twin' operate specifically within Digital Customer Experience Management (DCXM) compared to industrial manufacturing?",
                options: [
                    "It creates virtual replicas of customers' behaviors and preferences to simulate and test responses under varied digital scenarios",
                    "It creates a 3D CAD replica of a physical assembly line to detect mechanical overheating before a robotic arm fails",
                    "It mirrors an enterprise's financial ledger on a public blockchain to verify supplier tax compliance across borders",
                    "It duplicates a warehouse's RFID inventory tags into an MRP spreadsheet to automate raw-material purchase orders"
                ],
                answer: 0,
                explanation: "In CXM/CEM, a digital twin is a virtual replica of customers reflecting their behaviors, preferences, and interactions, allowing firms to test scenarios and diagnose friction points."
            },
            {
                id: 249,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "An e-commerce retailer uses customer digital twins to diagnose high shopping cart abandonment. Beyond immediate lost sales, which two operational problems does cart abandonment create?",
                options: [
                    "Increased customer acquisition costs and distorted inventory management",
                    "Regulatory fines under WEEE directives and physical factory safety hazards",
                    "Loss of patent exclusivity and heightened supplier raw-material tariffs",
                    "Employee role ambiguity and internal tokenism in product co-design"
                ],
                answer: 0,
                explanation: "Shopping cart abandonment—when a buyer initiates checkout but drops out before completion—leads to lost sales, increased customer acquisition costs, and inventory management distortions."
            },
            {
                id: 250,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "Which combination of capabilities defines the strategic value of text-based chatbots (Shaalan et al., 2022) in Digital CX?",
                options: [
                    "Constant 24/7 availability, instant response, personalization, and scalability",
                    "Physical product inspection, tactile sensory feedback, human empathy, and in-store layout",
                    "Tamper-evident ledger auditing, additive manufacturing, and cold-chain sensing",
                    "Up-market disruptive pricing, closed R&D secrecy, and linear prototyping"
                ],
                answer: 0,
                explanation: "Chatbots employ text-based dialogue to imitate natural conversation, offering constant availability, instant responses, personalization, and high scalability."
            },
            {
                id: 251,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "Which set of benefits best characterizes voice technology (such as Alexa, Siri, or Google Assistant) in digital customer interactions?",
                options: [
                    "Hands-free interaction, enhanced convenience, personalized assistance, and multi-device integration",
                    "Visual augmented reality overlays, virtual concert hosting, and physical showroom aesthetics",
                    "Automated material requirements planning, drone payload routing, and reverse logistics sorting",
                    "Peer-to-peer asset leasing, open-source SDK distribution, and crowdfunded equity"
                ],
                answer: 0,
                explanation: "Voice assistants facilitate digital service interactions through a hands-free experience, enhanced convenience, personalized assistance, and multi-device integration."
            },
            {
                id: 252,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "In Digital Customer Experience Management (DCEM), why does situating customer interactions in a digital setting provide a distinct managerial advantage over purely offline environments?",
                options: [
                    "Responses to managerial stimuli can be tested in real settings while customer reactions to consumption become transparent and visible",
                    "Customers are prevented from comparing competitor prices or sharing third-moment-of-truth reviews with external audiences",
                    "Firms no longer need to align emotional, sensorial, or social elements because digital interfaces rely solely on utilitarian logic",
                    "Managerial stimuli automatically eliminate customer defiance and prevent any form of value co-destruction across touchpoints"
                ],
                answer: 0,
                explanation: "DCEM situates CX in a digital setting where firm responses to managerial stimuli can be tested in real time and customer reactions to consumption are directly transparent and visible."
            },
            {
                id: 253,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "A luxury fashion brand designs an in-app virtual dressing room that lets users project garments onto their live camera feed and share outfits with friends for feedback. Which two Phygital CX pillars are most directly activated?",
                options: [
                    "Immersivity (fun from the interactive experience) and Sociability (enabling social interactions)",
                    "Practicality (basic functional utility) and Cost reduction (minimizing cloud server expenses)",
                    "Digital control (monitoring employee KPIs) and Compliance (verifying supplier labor standards)",
                    "Diagnostic analytics (explaining past churn) and Reverse logistics (refurbishing returned items)"
                ],
                answer: 0,
                explanation: "AR virtual try-ons generate fun and engagement (Immersivity), while sharing outfits with friends for social interaction activates Sociability."
            },
            {
                id: 254,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "A commuter buys a bottle of water from a station vending machine purely to quench thirst, whereas a collector buys a limited-edition cobalt-blue laptop for the pleasure of owning it. How are these two decisions classified?",
                options: [
                    "The water reflects a cognitive utilitarian approach ('buying a need'), while the laptop reflects an emotional hedonistic approach ('buying a want')",
                    "The water reflects an extrinsic social driving force, while the laptop reflects an intrinsic altruistic driving force",
                    "The water reflects a Third Moment of Truth advocacy behavior, while the laptop reflects a Zero Moment of Truth search",
                    "The water reflects phygital showrooming behavior, while the laptop reflects closed-door linear product development"
                ],
                answer: 0,
                explanation: "Utilitarian purchases satisfy a functional necessity ('I buy something I need', cognitive element), whereas hedonistic purchases fulfill a desire for emotional satisfaction during use ('I buy something I want', emotional element)."
            },
            {
                id: 255,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "Which phygital retail touchpoint exemplifies a 'Physical connector' rather than a 'Digital' or 'Media' connector?",
                options: [
                    "In-store spatial personalization and tailored fitting-room layouts",
                    "Interactive self-service checkout kiosks and shelf QR codes",
                    "Targeted social media video campaigns and branded packaging",
                    "Knowledgeable floor associates offering tailored styling advice"
                ],
                answer: 0,
                explanation: "In the Phygital CX Framework, Connectors are split into Media (promotional stimuli), Digital (devices/tech like kiosks/QR codes), Physical (in-store personalization), and Human (staff members)."
            },
            {
                id: 256,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "A customer buys a coffee maker, uses it every morning for two years, appreciates its quiet brewing mechanism, and eventually posts a five-star video review online. Which transition of Moments of Truth occurred?",
                options: [
                    "Transition from the Second Moment of Truth (ongoing product relationship) to the Third Moment of Truth (sharing experiences with others)",
                    "Transition from the Zero Moment of Truth (problem recognition) to the First Moment of Truth (initial shelf encounter)",
                    "Transition from the First Moment of Truth (first product impression) to the Zero Moment of Truth (online solution search)",
                    "Transition from the Third Moment of Truth (word-of-mouth advocacy) to the Second Moment of Truth (initial unboxing)"
                ],
                answer: 0,
                explanation: "Ongoing daily interaction with the product is the Second Moment of Truth (SMOT); publicly sharing that experience so others discover it is the Third Moment of Truth (TMOT)."
            },
            {
                id: 257,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "In the Phygital CX Framework, a consumer chooses an ethical, zero-waste refill station primarily out of environmental commitment rather than price savings or social prestige. Which driving force motivates this choice?",
                options: [
                    "An intrinsic driving force rooted in altruism (ethics and spirituality)",
                    "An extrinsic driving force rooted in economic efficiency and excellence",
                    "An extrinsic driving force rooted in social status and peer esteem",
                    "An intrinsic driving force rooted in hedonism and playful aesthetics"
                ],
                answer: 0,
                explanation: "Within the Phygital CX Framework, Altruism (ethics and spirituality) is an intrinsic driving force, distinct from Hedonism (intrinsic) and Economic/Social gains (extrinsic)."
            },
            {
                id: 258,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "How does Amazon's use of browsing and purchase history to generate tailored product suggestions differ from its one-click checkout and same-day delivery?",
                options: [
                    "Tailored recommendations represent CRM data analytics, whereas one-click checkout and fast delivery represent CXM journey design",
                    "Tailored recommendations represent physical CX elements, whereas one-click checkout and fast delivery represent cognitive utilitarianism",
                    "Tailored recommendations represent Third Moment of Truth advocacy, whereas fast delivery represents Zero Moment of Truth discovery",
                    "Tailored recommendations represent reverse logistics recovery, whereas one-click checkout represents additive manufacturing"
                ],
                answer: 0,
                explanation: "Using purchase history and browsing data to tailor recommendations is a classic CRM application, whereas streamlining website design, checkout, and delivery speed exemplifies CXM/CEM."
            },
            {
                id: 259,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Hard",
                question: "When a manufacturing firm builds a metaverse environment alongside customer digital twins, what distinct purposes do the two applications serve?",
                options: [
                    "The metaverse supports brand promotion and virtual spaces, while customer digital twins simulate buyer behaviors to fix journey drop-offs",
                    "The metaverse replaces physical raw-material mining, while customer digital twins enforce GDPR cookie consent across retail stores",
                    "The metaverse conducts automated payroll accounting, while customer digital twins calculate Tier-3 supplier carbon footprints",
                    "The metaverse eliminates the need for human staff, while customer digital twins replace physical product prototypes in factories"
                ],
                answer: 0,
                explanation: "Businesses use the metaverse for advertising, brand promotion, and virtual environments, whereas customer digital twins replicate buyer behaviors and preferences to test scenarios like cart abandonment."
            },
            {
                id: 260,
                topic: "Digital & Phygital Customer Experience (CXM)",
                difficulty: "Medium",
                question: "Why does Digital Business Management treat terms like 'customer, consumer, client, buyer' or 'firm, company, brand' as interchangeable in broad frameworks despite subtle strict differences?",
                options: [
                    "Because managerial stimuli and experience design principles operate across the broader exchange relationship regardless of role label",
                    "Because international accounting standards legally merge retail consumers and corporate B2B clients into a single tax category",
                    "Because digital platforms eliminate all distinctions between upstream raw-material suppliers and downstream end-users",
                    "Because CRM databases are technically incapable of storing separate records for individual buyers versus institutional clients"
                ],
                answer: 0,
                explanation: "While not exact synonyms in strict economic definitions, DBM often uses these terms interchangeably because CXM and digital strategy frameworks analyze the overarching value interaction between organizations and buyers."
            },
            {
                id: 261,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Medium",
                question: "Value co-creation involves customers in service creation through two primary mechanisms. Which pairing accurately identifies both mechanisms?",
                options: [
                    "Customers acting as guides for other customers (e.g., TripAdvisor) and customers working directly with the business (e.g., My Starbucks Idea)",
                    "Customers funding R&D through equity purchases (e.g., IPOs) and customers manufacturing components via home 3D printers",
                    "Customers auditing supplier labor conditions (e.g., WEEE) and customers managing warehouse logistics via personal drones",
                    "Customers setting dynamic surge prices (e.g., Uber) and customers drafting binding regulatory statutes for digital platforms"
                ],
                answer: 0,
                explanation: "Value co-creation occurs in two ways: customers acting as guides for other customers (like TripAdvisor reviews) and customers collaborating directly with the firm (like My Starbucks Idea)."
            },
            {
                id: 262,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "Which combination of organizational and behavioral obstacles can cause a value co-creation initiative to fail?",
                options: [
                    "Lack of capability or capacity, insufficient time to organize activities, role conflicts, and non-cooperation or defiance",
                    "Excessive patent protection, overly high profit margins, low customer awareness, and rigid physical store hours",
                    "Rapid viral adoption by early majority users, falling marginal server costs, and high employee share ownership",
                    "Strict adherence to universalist ethics, continuous incremental upgrades, and standardized RFID inventory tags"
                ],
                answer: 0,
                explanation: "Co-creation can go wrong due to lack of capability or capacity, lack of time needed to involve and organize activities, role conflicts, and non-cooperation or defiance."
            },
            {
                id: 263,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "How is 'Value Co-Destruction' defined in service systems, and what concrete mechanism frequently triggers it?",
                options: [
                    "An interactional process that declines system well-being when participants misuse resources or fail to coordinate, often triggered by tokenism",
                    "A deliberate cost-cutting strategy where firms eliminate physical retail branches to force customers onto self-service mobile apps",
                    "A competitive market dynamic where low-end entrants offer no-frills products that gradually erode an incumbent's profit margins",
                    "A linear manufacturing breakdown where defective raw materials increase reverse logistics expenses and warehouse waste"
                ],
                answer: 0,
                explanation: "Value co-destruction occurs when participants intentionally or accidentally misuse resources or fail to adapt/coordinate interactions—such as through tokenism—reducing the welfare of at least one party."
            },
            {
                id: 264,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "In the cases of Tropicana's carton redesign and the launch of the video game 'No Man's Sky', what core dynamic of value co-destruction did both illustrate?",
                options: [
                    "Misalignment between firm actions and customer expectations led users to collectively share dissatisfaction, eroding brand and system well-being",
                    "Hackers exploited weak remote access credentials in factory operational technology to alter physical production settings",
                    "Rival firms copied unpatented product features so rapidly that temporary competitive advantage collapsed into parity",
                    "A lack of rural broadband infrastructure prevented late-majority consumers from downloading essential software updates"
                ],
                answer: 0,
                explanation: "Both Tropicana's alienating packaging redesign and No Man's Sky's unmet launch promises illustrate value co-destruction, where customers publicly share unhappiness and system well-being declines."
            },
            {
                id: 265,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "According to Ogunbodede et al. (2022), how do 'Defiance' and 'Subversion' differ as dimensions of value co-destruction?",
                options: [
                    "Defiance is the open refusal to obey or challenge authority, whereas subversion is a covert, systematic attempt to undermine a system from within",
                    "Defiance is an accidental misuse of technical instructions by novices, whereas subversion is constructive feedback submitted through official forums",
                    "Defiance occurs exclusively among internal factory employees, whereas subversion occurs exclusively among third-party logistics suppliers",
                    "Defiance involves passive tolerance of service delays, whereas subversion involves voluntary advocacy on behalf of a struggling brand"
                ],
                answer: 0,
                explanation: "Defiance is an open act of refusing to obey or challenging authority, while subversion is a more covert, systematic attempt to undermine or overthrow a system from within."
            },
            {
                id: 266,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "In Ogunbodede et al.'s (2022) framework, which set of customer behaviors specifically constitutes 'Participation' versus 'Citizenship' in value co-creation?",
                options: [
                    "Participation includes information seeking, information sharing, personal interaction, and responsible behaviour; Citizenship includes feedback, advocacy, helping, and tolerance",
                    "Participation includes giving feedback, brand advocacy, helping peers, and tolerance; Citizenship includes ignoring instructions, withholding data, and opposition",
                    "Participation includes open refusal of rules and irresponsible conduct; Citizenship includes covertly undermining platform algorithms through negative reviews",
                    "Participation includes paying recurring subscription fees on time; Citizenship includes purchasing corporate shares through an employee stock plan"
                ],
                answer: 0,
                explanation: "Ogunbodede et al. (2022) divide co-creation into Participation (information seeking, information sharing, personal interaction, responsible behaviour) and Citizenship (feedback, advocacy, helping, tolerance)."
            },
            {
                id: 267,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "Under Ogunbodede et al. (2022), which behaviors are classified under 'Defiance' rather than 'Subversion' in value co-destruction?",
                options: [
                    "Ignoring information, withholding information, impersonal interaction, and irresponsible behaviour",
                    "Negative feedback, active opposition, neglecting obligations, and intolerance toward others",
                    "Information seeking, personal interaction, constructive feedback, and peer helping",
                    "Voluntary tolerance of service errors, brand advocacy, and responsible compliance"
                ],
                answer: 0,
                explanation: "In Ogunbodede et al. (2022), Defiance consists of ignoring information, withholding information, impersonal interaction, and irresponsible behaviour, whereas Subversion consists of negative feedback, opposition, neglecting, and intolerance."
            },
            {
                id: 268,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "A disgruntled platform user systematically posts coordinated negative reviews, opposes community guidelines, and displays intolerance toward new members to erode trust from within. How does Ogunbodede et al. (2022) classify this?",
                options: [
                    "Subversion, characterized by negative feedback, opposition, neglecting, and intolerance",
                    "Defiance, characterized by withholding information and impersonal interaction",
                    "Citizenship, characterized by constructive feedback, advocacy, and tolerance",
                    "Participation, characterized by information seeking and responsible behaviour"
                ],
                answer: 0,
                explanation: "Negative feedback, opposition, neglecting, and intolerance are the four specific indicators of Subversion in Ogunbodede et al.'s (2022) co-destruction taxonomy."
            },
            {
                id: 269,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Medium",
                question: "What structural shift defines the 'Sharing Economy' in digital business, and what two core factors sustain its viability?",
                options: [
                    "Consumers become sellers sharing their possessions via platforms, sustained by environmental sustainability and interpersonal trust",
                    "Manufacturers retain perpetual ownership of all hardware, sustained by proprietary patents and closed vertical integration",
                    "Governments subsidize peer-to-peer marketplaces, sustained by strict price ceilings and elimination of digital intermediaries",
                    "Enterprises outsource R&D exclusively to medical experts, sustained by non-disclosure agreements and single-source suppliers"
                ],
                answer: 0,
                explanation: "In the sharing economy (C2C/P2P model), consumers become sellers and share possessions via digital platforms, relying heavily on trust and environmental sustainability."
            },
            {
                id: 270,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "Why is 'tokenism' cited as a classic catalyst for value co-destruction in digital customer engagement?",
                options: [
                    "When firms invite user input superficially without genuine intent to act on it, customers feel deceived and retaliate through public backlash",
                    "When platforms reward top contributors with digital badges that hold high monetary resale value on secondary markets",
                    "When companies restrict beta testing exclusively to tech enthusiasts who possess advanced programming expertise",
                    "When organizations replace human customer service agents with conversational chatbots during peak holiday shopping periods"
                ],
                answer: 0,
                explanation: "Tokenism—making only a perfunctory or symbolic effort to involve customers—triggers conflicts and perceived disrespect, prompting customers to share unhappiness and co-destroy value."
            },
            {
                id: 271,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "In the 'My Starbucks Idea' initiative, over 150,000 customer submissions yielded 277 implemented innovations (such as splash sticks and cake pops). Why does this exemplify successful value co-creation?",
                options: [
                    "The firm and customers integrated their resources collaboratively and shared the resulting product and experience benefits",
                    "The firm bypassed external stakeholders completely to protect intellectual property inside a closed R&D laboratory",
                    "Customers acted solely as passive recipients of managerial pricing stimuli without influencing product design",
                    "The firm penalized unsuccessful contributors to eliminate the paradox of choice in product development"
                ],
                answer: 0,
                explanation: "My Starbucks Idea demonstrates value co-creation because the company and customers worked together, integrating ideas and operational resources so both sides shared the created value."
            },
            {
                id: 272,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "How does 'Anti-consumption' relate to customer subversion in digital business ecosystems?",
                options: [
                    "Consumers intentionally reject, restrict, or reclaim consumption practices to oppose perceived corporate overreach or unethical brand behavior",
                    "Consumers automatically switch to subscription models whenever the marginal cost of digital delivery approaches zero",
                    "Firms deliberately limit product supply during launch windows to stimulate scarcity-driven brand prestige",
                    "Suppliers refuse to share Tier-2 raw-material provenance data due to incompatible legacy ERP databases"
                ],
                answer: 0,
                explanation: "Anti-consumption is closely tied to customer subversion, where consumers purposefully resist or reject brands/consumption to challenge or undermine firm practices."
            },
            {
                id: 273,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Medium",
                question: "Which scenario illustrates the 'Citizenship' dimension of value co-creation rather than 'Participation'?",
                options: [
                    "A patient user calmly tolerates a minor app glitch and helps another customer troubleshoot the issue in a forum",
                    "A buyer reads the FAQ page to seek setup instructions and enters accurate shipping details at checkout",
                    "A user follows safety guidelines while operating a shared electric scooter and parks it inside a designated zone",
                    "A client communicates directly with a support agent to clarify billing dates on an annual subscription"
                ],
                answer: 0,
                explanation: "Tolerance and helping other users belong to Citizenship (voluntary extra-role behaviors), whereas information seeking, personal interaction, and responsible behavior belong to Participation."
            },
            {
                id: 274,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "When a patient intentionally withholds medical history details during a telehealth consultation and ignores the clinician's follow-up instructions, which co-destruction category applies?",
                options: [
                    "Defiance, through withholding information and ignoring information",
                    "Subversion, through organized opposition and negative public reviews",
                    "Citizenship, through constructive feedback and service tolerance",
                    "Showrooming, through offline inspection followed by online purchasing"
                ],
                answer: 0,
                explanation: "Withholding information and ignoring information are explicit sub-dimensions of Defiance in Ogunbodede et al.'s (2022) co-destruction framework, reducing welfare for both parties."
            },
            {
                id: 275,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "In Skog et al.'s (2018) analysis of digital disruption, how do sharing-economy and C2C platforms alter 'systemic' value creation and capture?",
                options: [
                    "An initial innovation unbundles resource linkages for direct peer transactions, prompting competitors to enter and reshape the entire sector",
                    "A single incumbent patents a proprietary algorithm that permanently blocks all new entrants from entering the industry",
                    "Vertical integration consolidates raw-material extraction, manufacturing, and retail inside one hierarchical corporation",
                    "Standardized physical storefronts replace mobile apps as the primary channel for verifying driver and rider identities"
                ],
                answer: 0,
                explanation: "Skog et al. (2018) emphasize that digital disruption breaks and recombines resource linkages for direct interactions (e.g., Uber) and triggers systemic shifts as rivals (e.g., Cabify, EasyTaxi) enter."
            },
            {
                id: 276,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Medium",
                question: "Why is 'role conflict' identified as a critical risk when organizations invite customers into value co-creation?",
                options: [
                    "Ambiguity over responsibilities between employees and participating customers can cause friction, delays, and degraded service outcomes",
                    "Customers legally acquire voting seats on the corporate board of directors whenever they submit product ideas",
                    "Employees are forced to surrender their intellectual property patents to external crowdsourcing solvers without compensation",
                    "Regulatory agencies classify co-creating customers as full-time staff subject to minimum-wage payroll taxes"
                ],
                answer: 0,
                explanation: "When boundaries and expectations between firm staff and co-creating customers are unclear, role conflicts emerge and undermine collaborative value creation."
            },
            {
                id: 277,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "Compare BetterHelp's digital mental health model with traditional therapy. Which change best exemplifies 'recombining linkages' in digital disruption?",
                options: [
                    "Combining matching algorithms, remote licensed therapists, and 24/7 asynchronous messaging into continuous support",
                    "Requiring patients to attend fixed weekly in-person appointments at a local clinic network paid per single session",
                    "Replacing licensed human psychologists entirely with autonomous humanoid robots inside hospital waiting rooms",
                    "Restricting therapy access exclusively to corporate executives through high-priced annual luxury memberships"
                ],
                answer: 0,
                explanation: "BetterHelp unbundled therapy from physical clinics and fixed weekly slots, then recombined matching algorithms, remote therapists, and 24/7 messaging into continuous digital care."
            },
            {
                id: 278,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Medium",
                question: "What distinguishes 'customers as guides for other customers' from 'customers working with the business' in value co-creation?",
                options: [
                    "Peer guidance shapes fellow buyers' decisions via reviews and forums, whereas firm collaboration feeds ideas directly into company offerings",
                    "Peer guidance requires formal employment contracts with the platform, whereas firm collaboration relies solely on anonymous web scraping",
                    "Peer guidance occurs only after a product is discontinued, whereas firm collaboration occurs strictly during warehouse shipping",
                    "Peer guidance reduces environmental sustainability, whereas firm collaboration eliminates all customer acquisition expenses"
                ],
                answer: 0,
                explanation: "Customers guide other customers by sharing reviews and advice (e.g., TripAdvisor), whereas working with the business involves co-designing or improving the company's products/services (e.g., My Starbucks Idea)."
            },
            {
                id: 279,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "In the BetterHelp case, how did digital disruption alter the underlying economic 'value logic' of mental health services?",
                options: [
                    "It shifted from episodic, per-session, space-constrained care to continuous, subscription-based, geographically unbound access",
                    "It shifted from low-cost automated self-help articles to high-margin luxury retreats in remote physical locations",
                    "It shifted from open-access community forums to closed, single-insurer hospital referrals with long waiting lists",
                    "It shifted from recurring monthly memberships to one-time hardware purchases of biometric monitoring headsets"
                ],
                answer: 0,
                explanation: "BetterHelp fundamentally altered traditional therapy's value logic—moving from physical space constraints, pay-per-session, and episodic care to unbound geography, subscription access, and continuous support."
            },
            {
                id: 280,
                topic: "Value Co-Creation, Co-Destruction & Sharing Economy",
                difficulty: "Hard",
                question: "When an online community member leaves constructive suggestions for improving a beta feature and defends the brand against unfair criticism, which two Citizenship behaviors are demonstrated?",
                options: [
                    "Feedback and advocacy",
                    "Information seeking and tolerance",
                    "Withholding information and opposition",
                    "Impersonal interaction and neglecting"
                ],
                answer: 0,
                explanation: "In Ogunbodede et al.'s (2022) co-creation table, offering improvement suggestions is 'Feedback' and defending/promoting the brand to others is 'Advocacy', both under Citizenship."
            },
            {
                id: 281,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "Using the museum innovation taxonomy, how does 'Place/access innovation' differ from 'Process innovation'?",
                options: [
                    "Place/access makes collections available globally via a digital platform, whereas process introduces digital ticketing and timed entry to manage flows",
                    "Place/access adds multilingual features to an existing audio guide, whereas process creates a fully virtual remote heritage experience",
                    "Place/access launches a recurring membership subscription scheme, whereas process builds an immersive VR reconstruction of an ancient city",
                    "Place/access relies on closed internal curatorial research, whereas process outsources exhibition design to external crowdsourcing solvers"
                ],
                answer: 0,
                explanation: "Place/access innovation expands where and how audiences reach the offering (global digital platform), whereas process innovation improves operational delivery (digital ticketing and timed entry)."
            },
            {
                id: 282,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "How does 'Incremental' innovation differ from 'Discontinuous' impact in the dimensions of innovation?",
                options: [
                    "Incremental makes a small improvement to an existing offering, whereas discontinuous creates a paradigm-shifting leap that can obsolete old markets",
                    "Incremental completely replaces an organization's core revenue model, whereas discontinuous refines an existing workflow within current operations",
                    "Incremental occurs exclusively in digital software startups, whereas discontinuous occurs solely in traditional physical manufacturing plants",
                    "Incremental requires open-source external collaboration, whereas discontinuous requires strict closed-door intellectual property secrecy"
                ],
                answer: 0,
                explanation: "Incremental degree refers to a relatively small improvement to an existing service (e.g., adding languages to an audio guide), while discontinuous impact is a radical, paradigm-shifting leap that transforms value creation and can obsolete established markets."
            },
            {
                id: 283,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In Rogers' Diffusion of Innovations curve, how do 'Early Adopters' (13.5%) differ strategically from 'Innovators' (2.5%)?",
                options: [
                    "Early Adopters hold the highest degree of opinion leadership to influence the mainstream, whereas Innovators are risk-takers closest to scientific sources",
                    "Early Adopters adopt out of sheer necessity due to low financial liquidity, whereas Innovators adopt only after prices fall for home consumers",
                    "Early Adopters represent the largest 34% segment of skeptical buyers, whereas Innovators represent traditionalists who resist technological change",
                    "Early Adopters avoid social contact outside their immediate family, whereas Innovators rely on mass-market television advertising before buying"
                ],
                answer: 0,
                explanation: "Innovators (2.5%) are extreme risk-takers connected to scientific sources, whereas Early Adopters (13.5%) are socially forward opinion leaders whose endorsement unlocks the Early Majority."
            },
            {
                id: 284,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Medium",
                question: "Which profile accurately distinguishes the 'Late Majority' (34%) from 'Laggards' (16%) in the Diffusion of Innovations?",
                options: [
                    "Late Majority are skeptical buyers who adopt after the average person once prices drop, whereas Laggards focus on traditions and adopt out of necessity",
                    "Late Majority possess the highest social status and opinion leadership, whereas Laggards are tech enthusiasts who test prototypes in labs",
                    "Late Majority adopt immediately after Early Adopters in corporate offices, whereas Laggards adopt before the Early Majority due to high liquidity",
                    "Late Majority are defined by close ties to scientific research institutes, whereas Laggards are defined by aggressive risk tolerance"
                ],
                answer: 0,
                explanation: "The Late Majority (34%) are skeptical and adopt after the average person due to lower prices and wider norms, while Laggards (16%) are tradition-focused, oldest on average, and adopt out of necessity rather than choice."
            },
            {
                id: 285,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Medium",
                question: "What does the concept of 'Jugaad' (frugal innovation) demonstrate about the nature of innovation?",
                options: [
                    "Innovation does not require sophisticated technology, as value can come from creatively reconfiguring limited resources",
                    "Innovation succeeds only when backed by heavy R&D capital and proprietary cloud infrastructure in advanced economies",
                    "Innovation must follow a strict linear sequence from laboratory patenting to global commercial marketing",
                    "Innovation is sustainable only when protected by international copyright law and high consumer switching costs"
                ],
                answer: 0,
                explanation: "Jugaad (frugal innovation) shows that innovation does not need to be technologically sophisticated; it is the innovative use of limited resources to solve practical problems."
            },
            {
                id: 286,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "Mapping real-world companies to the eight types of digital innovation, which pairing is accurate?",
                options: [
                    "Klarna represents changing pricing (Buy Now, Pay Later), while Dell and Airbnb represent removing intermediaries",
                    "Canva represents adding physical intermediaries, while Klarna represents replacing digital apps with printed directories",
                    "Airbnb represents closed linear product manufacturing, while Dell represents recurring subscription pricing for mainframe servers",
                    "Sony Walkman to iPod represents removing intermediaries, while Klarna represents varying methods of live-stream promotion"
                ],
                answer: 0,
                explanation: "In the types of digital innovation, Klarna exemplifies changing pricing (BNPL), Canva offers different forms of access, and Dell and Airbnb exemplify removing intermediaries."
            },
            {
                id: 287,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "What primary vulnerability of 'Closed Innovation' is illustrated by the failure of the Wi-Fi-connected juicer startup Juicero?",
                options: [
                    "Developing complex products behind closed doors in a linear sequence risks creating offerings whose value customers do not perceive",
                    "Sharing proprietary software development kits with external third-party developers allows rivals to clone the hardware cheaply",
                    "Broadcasting narrow technical problems to an open online crowd generates too many competing designs to evaluate effectively",
                    "Relying on external manufacturing partners like Lonza creates organizational silos that delay regulatory safety approvals"
                ],
                answer: 0,
                explanation: "Closed innovation follows an internal linear path (Research -> Prototype -> Testing -> Development -> Marketing). Its core risk, shown by Juicero, is that customers may not see real value in the final product."
            },
            {
                id: 288,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "Carrasco-Carvajal et al. (2023) categorize Open Innovation into Outside-In, Inside-Out, and Coupled modes. Which pairing matches each mode to its correct mechanism and example?",
                options: [
                    "Outside-In integrates external ideas (LEGO competitions); Inside-Out shares unused internal assets (Google Play SDKs); Coupled blends both (COVID-19 vaccine)",
                    "Outside-In licenses unused patents to rivals (Google Play); Inside-Out solicits fan designs (LEGO); Coupled keeps all R&D strictly internal (Apple)",
                    "Outside-In relies on closed employee labs (Juicero); Inside-Out restricts APIs from third parties (Netflix); Coupled eliminates external partnerships (Amazon)",
                    "Outside-In acquires raw-material mines (Apple); Inside-Out outsources last-mile delivery (Walmart); Coupled automates factory assembly (BMW)"
                ],
                answer: 0,
                explanation: "Outside-In (inbound) brings external contributions in (LEGO Ideas); Inside-Out (outbound) shares internal resources/SDKs externally (Google Play); Coupled combines both (COVID-19 vaccine development)."
            },
            {
                id: 289,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In Table 7.2 on Crowdsourcing (Barca et al., 2023; Steils & Hanine, 2022), how do 'Fishing', 'Collective Production', and 'Hunting' align with the stages of innovation?",
                options: [
                    "Fishing generates new ideas, Collective Production selects and refines concepts, and Hunting tests concepts with experts before launch",
                    "Fishing tests final prototypes with specialists, Collective Production broadcasts narrow queries, and Hunting gathers mass public votes",
                    "Fishing recruits internal factory engineers, Collective Production eliminates external solvers, and Hunting automates post-purchase support",
                    "Fishing protects trade secrets from competitors, Collective Production avoids moderation costs, and Hunting relies on unvetted novices"
                ],
                answer: 0,
                explanation: "Fishing is used for generating new ideas, Collective Production for selecting the best ideas and refining concepts, and Hunting for testing concepts with targeted experts before launch."
            },
            {
                id: 290,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "What are the key disadvantages of the 'Fishing' model of crowdsourcing compared to 'Collective Production'?",
                options: [
                    "Fishing suffers from lack of solver integration, paradox of choice from too many submissions, and negative comments from unselected solvers",
                    "Fishing requires extensive pre-work to vet domain experts and suffers when invited specialists decline to participate in the challenge",
                    "Fishing exposes core intellectual property to competitors working in teams and demands heavy technical moderation during collaboration",
                    "Fishing works only for broad, urgent global crises and prevents organizations from paying solvers upon selecting a winning solution"
                ],
                answer: 0,
                explanation: "In Fishing (e.g., Elon Musk asking X users), individual solvers work alone (lack of integration), seekers face a paradox of choice, and rejected solvers may post negative comments."
            },
            {
                id: 291,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "Why does 'Collective Production' (such as scientists collaborating on a COVID-19 vaccine or the NASA Space Apps Challenge) require careful managerial governance?",
                options: [
                    "Solvers need specific roles, moderators are required for technical support, and participants may share gained knowledge or IP with competitors",
                    "Individual solvers work in total isolation, making it impossible to combine modular outputs into a broad-scope solution",
                    "Seekers must personally identify and recruit 50,000 accredited specialists before broadcasting any challenge details online",
                    "Payment is strictly prohibited under open-source rules, causing severe time commitments for single solo contributors"
                ],
                answer: 0,
                explanation: "Collective production tackles broad problems through knowledge exchange, but requires assigning specific roles, providing moderators/tech support, and managing the risk of competitors accessing shared IP."
            },
            {
                id: 292,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "How does 'Hunting' crowdsourcing (exemplified by Ireland's Best Doctors network of 50,000+ medical experts) differ in its operational trade-offs?",
                options: [
                    "It saves significant time by targeting relevant field experts, but requires upfront pre-work to set criteria and risks experts declining to help",
                    "It opens narrow problems to an unfiltered global crowd at low cost, but creates a paradox of choice from thousands of amateur entries",
                    "It relies on peer-to-peer knowledge exchange among anonymous novices, but requires constant moderation to prevent forum subversion",
                    "It eliminates all external solver input in favor of internal linear prototyping, but risks building products customers do not value"
                ],
                answer: 0,
                explanation: "Hunting targets relevant domain experts to save time and ensure quality, but requires pre-work to identify criteria/solvers and faces the risk that busy experts may not be interested in helping."
            },
            {
                id: 293,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In Design Thinking, which five core mindsets/principles guide human-centered problem solving?",
                options: [
                    "Empathy, integrative thinking, optimism, experimentalism, and collaboration",
                    "Efficiency, standardization, hierarchy, risk aversion, and linear execution",
                    "Digitization, automation, predictive analytics, scalability, and cost reduction",
                    "Universalism, utilitarianism, situationalism, compliance, and accountability"
                ],
                answer: 0,
                explanation: "Design thinking rests on five characteristics: Empathy, Integrative thinking (holistic viewpoint), Optimism, Experimentalism (trying and refining ideas), and Collaboration."
            },
            {
                id: 294,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Medium",
                question: "What is the correct sequence and focus of the three core phases of Design Thinking?",
                options: [
                    "Inspiration (understanding the problem), Ideation (brainstorming and prototyping), and Implementation (making the business case)",
                    "Gather (collecting raw sales figures), Organise (grouping by product), and Distribute (sharing stock replenishment plans)",
                    "Define (scoping product boundaries), Trace (identifying Tier-3 mines), and Verify (auditing supplier labor compliance)",
                    "Research (internal lab discovery), Testing (closed quality assurance), and Marketing (mass-media commercial launch)"
                ],
                answer: 0,
                explanation: "Design thinking follows three steps: Inspiration (understanding the problem and skills needed), Ideation (brainstorming, scenarios, prototypes), and Implementation (planned from the start, making the business case)."
            },
            {
                id: 295,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In creative problem solving, why did Henry Ford's quote about 'faster horses' illustrate the importance of Empathy Mapping?",
                options: [
                    "Customers articulate surface symptoms rather than deeper, unarticulated needs that must be uncovered through empathetic observation",
                    "Customers always know the exact engineering specifications required for discontinuous technological leaps",
                    "Firms should ignore customer feedback completely and rely solely on executive intuition during product launches",
                    "Incremental improvements to existing transport modes consistently outperform radical innovations in profitability"
                ],
                answer: 0,
                explanation: "In Design Thinking, a problem is an unmet need satisfying a user's purpose. Customers often cannot articulate their deeper needs ('faster horses'), which an Empathy Map helps uncover."
            },
            {
                id: 296,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "When constructing an Empathy Map, which quadrants reflect direct observation versus those requiring researcher interpretation?",
                options: [
                    "'Says', 'Does', and 'Sees' are directly observed, whereas 'Thinks', 'Feels', and 'Hears' require researcher interpretation",
                    "'Thinks' and 'Feels' are directly measured via biometric sensors, whereas 'Says' and 'Does' are purely fictional assumptions",
                    "'Pains' and 'Gains' are copied from financial balance sheets, whereas 'Sees' and 'Hears' are dictated by corporate mission statements",
                    "All eight Empathy Map quadrants rely exclusively on quantitative CRM purchase logs without qualitative user observation"
                ],
                answer: 0,
                explanation: "Says (explicitly expressed), Does (actions/behaviors), and Sees (environment observations) are directly observable, whereas Thinks, Feels, Hears (and often Pains/Gains) require interpretation by the researcher."
            },
            {
                id: 297,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "How do the two empathy-mapping synthesis templates—the user Point-of-View (POV) statement and the User Need statement—differ in structure?",
                options: [
                    "The POV statement captures persona, action, barrier, cause, and emotional reaction in first person; the User Need statement links persona, need, and insight",
                    "The POV statement defines the firm's 20-year legacy vision; the User Need statement lists quarterly revenue targets per customer segment",
                    "The POV statement maps Tier-1 to Tier-3 component suppliers; the User Need statement calculates marginal cloud hosting expenses",
                    "The POV statement classifies buyers into Rogers' adopter bell curve; the User Need statement scores resources on VRIN criteria"
                ],
                answer: 0,
                explanation: "The POV statement is framed as 'I am (persona) trying to (verb) but (barrier) because (cause) which makes me feel (emotional reaction)', whereas the User Need statement is '(Persona) needs a way to (need) because (insight)'."
            },
            {
                id: 298,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Medium",
                question: "In Design Thinking and CXM, what defines a 'Persona'?",
                options: [
                    "A fictional, research-backed character representing a user group's real behaviors, goals, traits, and motivations",
                    "An individual celebrity influencer hired to promote a brand's products across live-streaming channels",
                    "A real-time algorithmic avatar that automatically negotiates prices with suppliers on B2B exchanges",
                    "A legal proxy authorized to sign intellectual property licensing agreements during open innovation hackathons"
                ],
                answer: 0,
                explanation: "A persona is a fictional character based on real data collected through user research that represents a set of users, defining their characteristics, behaviors, goals, and traits."
            },
            {
                id: 299,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In the 'Four Ws' problem-framing method (Who, What, Where, Why), what specific dimensions does the 'Where' question investigate?",
                options: [
                    "The physical or digital context in which the user experiences the problem and who else is involved",
                    "The demographic traits, motivations, and persona characteristics of the affected user group",
                    "The underlying pain points, struggles, and specific tasks that the user needs to accomplish",
                    "The strategic value that solving the problem brings to both the user and the business"
                ],
                answer: 0,
                explanation: "In the Four Ws, 'Where' examines the context in which the problem occurs—specifically whether it is in a physical or digital space and who else is involved."
            },
            {
                id: 300,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In the 'Big' (Macmillan Toy Company) Empathy Map case, what core tension did Josh Baskin's perspective reveal about toy design?",
                options: [
                    "Adults focused on practicality, sales, and marketability, missing the imaginative playfulness that makes toys genuinely fun for children",
                    "Children demanded complex digital augmented reality apps, while executives wanted to sell low-cost wooden blocks",
                    "Manufacturing engineers lacked the additive 3D-printing capacity to produce transforming robot prototypes on schedule",
                    "Retail distributors refused to stock new toy lines unless backed by recurring monthly subscription memberships"
                ],
                answer: 0,
                explanation: "The Macmillan Toy Company empathy map highlights the gap between profit- and practicality-driven adult executives and a child's imaginative, fun-centered perspective."
            },
            {
                id: 301,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "When managing Design Thinking at an organizational level, how does a 'Mission Statement' differ from a 'Vision Statement'?",
                options: [
                    "A mission statement explains the organization's current existence, what it does, and for whom, whereas a vision statement defines its desired future legacy",
                    "A mission statement sets confidential quarterly profit margins, whereas a vision statement lists mandatory compliance penalties for staff",
                    "A mission statement describes external supplier ethical standards, whereas a vision statement details internal ERP software architecture",
                    "A mission statement targets early-majority retail buyers, whereas a vision statement addresses laggard consumers who buy out of necessity"
                ],
                answer: 0,
                explanation: "A mission statement is a single sentence/short paragraph explaining why an organization exists, what it does, and for whom; a vision statement defines the desired image or legacy far into the future."
            },
            {
                id: 302,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "Beyond Vision, which three organizational elements are required to manage Design Thinking effectively across a company?",
                options: [
                    "Facilities (dedicated design spaces), Cultural capital (workforce design capability), and Directives (mandates holding staff accountable)",
                    "Patents (legal IP protection), Robotics (automated factory lines), and Tariffs (cross-border trade barriers)",
                    "Showrooming (offline browsing), Webrooming (online search), and Cart abandonment (checkout drop-off analytics)",
                    "Descriptive analytics (past reporting), Predictive modeling (forecasting), and Prescriptive optimization (action rules)"
                ],
                answer: 0,
                explanation: "Managing design thinking requires four elements: Vision (long-term goals), Facilities (physical spaces/resources), Cultural capital (workforce design knowledge/capability), and Directives (mandates for accountability)."
            },
            {
                id: 303,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "In an organization's design management structure, what does 'Cultural capital' specifically refer to?",
                options: [
                    "The collective understanding, knowledge, and capability of the organization's workforce in relation to design",
                    "The financial cash reserves and lines of credit allocated to fund external crowdsourcing prize pools",
                    "The physical prototyping workshops, 3D printers, and Miro software licenses purchased for R&D teams",
                    "The brand status and luxury prestige perceived by high-income consumers when purchasing designer goods"
                ],
                answer: 0,
                explanation: "Within Managing Design Thinking, Cultural capital denotes the understanding, knowledge, and capability of the organization's workforce regarding design."
            },
            {
                id: 304,
                topic: "Open Innovation, Crowdsourcing & Ideation",
                difficulty: "Hard",
                question: "A traditional museum adds multilingual narration and hearing-loop accessibility to its existing audio guides, while a rival museum launches a fully remote virtual heritage platform replacing physical visits. How do these compare?",
                options: [
                    "The first is incremental innovation with continuous impact; the second is radical innovation with discontinuous impact",
                    "The first is business model innovation with discontinuous impact; the second is process innovation with continuous impact",
                    "The first is coupled open innovation; the second is frugal Jugaad innovation using limited physical resources",
                    "The first is hunting crowdsourcing; the second is reverse logistics recovery of obsolete museum hardware"
                ],
                answer: 0,
                explanation: "Upgrading an existing audio guide is incremental (small improvement) and continuous (within existing operating model), whereas replacing physical visits with a remote digital-first experience is radical and discontinuous."
            },
            {
                id: 305,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "What fundamental shift characterizes the transition from Industry 4.0 to Industry 5.0, and what are Industry 5.0's three core values?",
                options: [
                    "It moves toward a human-centered approach grounded in human-centricity, sustainability, and resilience",
                    "It moves toward full lights-out factory automation grounded in speed, secrecy, and cost minimization",
                    "It moves toward fossil-fuel-powered mass production grounded in standardization, volume, and hierarchy",
                    "It moves toward decentralized peer-to-peer bartering grounded in deregulation, anonymity, and speculation"
                ],
                answer: 0,
                explanation: "Industry 5.0 complements Industry 4.0 by adopting a human-centered approach built on three core values: human-centricity, sustainability, and resilience."
            },
            {
                id: 306,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "How did Moderna's early 'digitization' decisions directly enable its rapid response to COVID-19 in January 2020?",
                options: [
                    "Replacing manual spreadsheets with a structured digital drug design studio and cloud infrastructure enabled designing a vaccine candidate within 48 hours",
                    "Acquiring a global network of physical retail pharmacies enabled distributing millions of refrigerated doses within two weeks of sequencing",
                    "Outsourcing all mRNA sequence modeling to an open public crowdsourcing contest eliminated the need for internal cloud computing",
                    "Relying on paper-based regulatory binders prevented cyber-physical ransomware attacks from halting clinical trial manufacturing"
                ],
                answer: 0,
                explanation: "Moderna replaced manual spreadsheet entry with a digital drug design studio (machine-readable data) and integrated cloud systems, allowing it to design a COVID-19 vaccine candidate in 48 hours once the genome was published."
            },
            {
                id: 307,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "What three organizational elements made Moderna's digital transformation a full 'business model shift' rather than a mere technological upgrade?",
                options: [
                    "A platform-based business model, integrated cross-functional data processes, and owning its own digital manufacturing facility",
                    "A subscription-based consumer app, automated programmatic ad bidding, and franchise licensing to independent local clinics",
                    "A linear closed-door R&D pipeline, third-party contract warehousing, and one-time fee-for-service diagnostic testing",
                    "A peer-to-peer patient data marketplace, blockchain royalty tokens, and drone-based last-mile prescription delivery"
                ],
                answer: 0,
                explanation: "Moderna's business model shift rested on three pillars: a platform-based model (shared digital/scientific components), integrated organizational processes across R&D and manufacturing, and proprietary digital manufacturing."
            },
            {
                id: 308,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "When Moderna scaled rapidly into commercial COVID-19 vaccine operations for the first time, which set of strategic risks did it confront?",
                options: [
                    "Zero prior commercial experience, capacity limits requiring Lonza partnership, silo risk from a separate COVID unit, and protecting 20+ other programs",
                    "Declining global demand for mRNA therapeutics, excess idle factory floor space, and consumer backlash over high retail subscription prices",
                    "Patent expiration on its core cloud software, hostile takeover bids from legacy airlines, and inability to recruit scientific researchers",
                    "Physical showrooming by hospital buyers, high shopping cart abandonment rates, and WEEE electronic waste compliance penalties"
                ],
                answer: 0,
                explanation: "Moderna faced six scaling risks: no commercial experience, insufficient manufacturing capacity, reliance on Lonza, potential silos from a separate coronavirus unit, neglecting 20+ other programs, and global execution demands."
            },
            {
                id: 309,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Why can creating a separate business unit for an urgent flagship product (such as Moderna's coronavirus unit) threaten a digitally transformed organization?",
                options: [
                    "It risks creating organizational silos that weaken the integrated digital architecture and shared learning across the wider portfolio",
                    "It automatically violates international antitrust laws and forces the parent firm to divest its cloud infrastructure",
                    "It eliminates all need for external manufacturing partners while doubling the speed of regulatory clinical trials",
                    "It shifts the company from a scalable digital platform into a non-scalable local consultancy overnight"
                ],
                answer: 0,
                explanation: "In the Moderna case, establishing a separate coronavirus business unit risked creating silos that could undermine its integrated digital architecture and overshadow its 20+ other programs."
            },
            {
                id: 310,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "Which three broad organizational domains represent the primary challenges firms encounter during digital transformation?",
                options: [
                    "Culture and skills within the organization, ecosystems (wider environment), and infrastructure and technology",
                    "Raw-material extraction, physical shipping containers, and traditional print newspaper advertising",
                    "Mission statement phrasing, office furniture aesthetics, and manual bookkeeping ledgers",
                    "Employee stock purchase plans, commercial aircraft fuel efficiency, and airport gate slots"
                ],
                answer: 0,
                explanation: "Digital transformation faces three core challenges: internal culture and skills, external ecosystems (the wider environment), and infrastructure and technology."
            },
            {
                id: 311,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Why are digital change projects uniquely difficult for managers to control compared to traditional capital projects?",
                options: [
                    "New technology evolves rapidly and is often launched before full testing, requiring a digital mindset and clear value justification",
                    "Digital technologies require decades of physical construction before any prototype can be shown to internal executives",
                    "Once deployed, digital software never requires updates, maintenance, or employee retraining across departments",
                    "Digital transformation projects are legally exempt from financial ROI evaluation and stakeholder accountability"
                ],
                answer: 0,
                explanation: "Digital change projects are harder to manage because technology moves fast, is often launched before thorough testing, requires a digital mindset from leaders, and must demonstrate value to justify investment."
            },
            {
                id: 312,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "How does 'Ethics in Digital Business' differ from 'Digital Business for Ethics'?",
                options: [
                    "Ethics in Digital Business governs responsible internal operations (privacy, worker well-being), while Digital Business for Ethics leverages platforms to advance societal goals like UN SDGs",
                    "Ethics in Digital Business focuses on charitable donations to NGOs, while Digital Business for Ethics focuses on maximizing shareholder dividends via AI surveillance",
                    "Ethics in Digital Business applies exclusively to non-profit foundations, while Digital Business for Ethics applies solely to state-owned utilities",
                    "Ethics in Digital Business regulates physical supply-chain emissions, while Digital Business for Ethics regulates internal employee keystroke tracking"
                ],
                answer: 0,
                explanation: "'Ethics in Digital Business' concerns conducting internal activities responsibly (e.g., data privacy, employee well-being), whereas 'Digital Business for Ethics' uses digital platforms to better society (e.g., UN SDGs)."
            },
            {
                id: 313,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Evaluating Amazon's 'all-costs-justified, warp-speed' AI adoption through three ethical lenses, how do Universalist, Utilitarian, and Situationalist perspectives diverge?",
                options: [
                    "Universalist condemns violations of privacy and non-exploitation; Utilitarian weighs consumer gains against job losses; Situationalist judges based on retraining safety nets",
                    "Universalist approves any action that boosts productivity; Utilitarian bans all workplace automation; Situationalist evaluates only quarterly stock returns",
                    "Universalist focuses strictly on carbon emissions; Utilitarian focuses strictly on patent law; Situationalist focuses strictly on customer checkout speed",
                    "Universalist requires government ownership of AI; Utilitarian mandates open-source code; Situationalist prohibits cross-border cloud data storage"
                ],
                answer: 0,
                explanation: "A Universalist rejects violating fundamental principles (privacy, autonomy, non-exploitation); a Utilitarian weighs overall utility (productivity/consumer gains vs. displacement/surveillance harms); a Situationalist looks at context (availability of retraining/safety nets)."
            },
            {
                id: 314,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "Meta's installation of employee tracking software to monitor mouse movements, clicks, keystrokes, and attention illustrates an ethical tension within which domain?",
                options: [
                    "Ethics in Digital Business, specifically balancing operational monitoring against employee well-being and privacy",
                    "Digital Business for Ethics, specifically leveraging social media algorithms to achieve UN Sustainable Development Goals",
                    "Circular Disruption, specifically reducing waste from electrical and electronic equipment in corporate offices",
                    "Frugal Innovation, specifically reconfiguring limited hardware resources to serve low-income rural consumers"
                ],
                answer: 0,
                explanation: "Employee surveillance software tracking keystrokes and attention directly raises issues of employee well-being and data privacy under 'Ethics in Digital Business'."
            },
            {
                id: 315,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "How does the Indian platform 'Menstrupedia' exemplify 'Digital Business for Ethics'?",
                options: [
                    "It uses culturally tailored comics, videos, and forums to advance UN SDGs 3 and 5 by overcoming menstrual health stigma and access gaps",
                    "It deploys predictive warehouse robotics to minimize last-mile delivery emissions for urban luxury fashion retailers",
                    "It installs biometric attention-tracking software on rural school computers to enforce strict student productivity metrics",
                    "It monetizes anonymized user health records by selling targeted advertising space to multinational pharmaceutical firms"
                ],
                answer: 0,
                explanation: "Menstrupedia addresses lack of menstrual hygiene education and open communication in India (aligning with SDG 3 Good Health & Well-being and SDG 5 Gender Equality) through accessible digital media and forums."
            },
            {
                id: 316,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Comparing the ethical challenges of digital transformation across Netflix, Starbucks, and Airbnb, which pairing accurately matches each firm to its primary ethical dilemma?",
                options: [
                    "Netflix faces user tracking and content moderation; Starbucks faces consent in targeted marketing; Airbnb faces housing affordability and hotel tax parity",
                    "Netflix faces physical warehouse worker injuries; Starbucks faces WEEE electronic waste; Airbnb faces algorithmic autonomous vehicle accidents",
                    "Netflix faces unfair hotel licensing competition; Starbucks faces content moderation censorship; Airbnb faces biometric keystroke surveillance",
                    "Netflix faces carbon emissions from jet fleets; Starbucks faces clinical trial data manipulation; Airbnb faces counterfeit prescription drugs"
                ],
                answer: 0,
                explanation: "Netflix's ethical issues center on behavioral data privacy and content moderation; Starbucks' center on customer data consent for targeted offers; Airbnb's center on fair hotel competition/taxes, housing affordability, community strain, and safety."
            },
            {
                id: 317,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "In Disruptive Digital Innovations (DDI), how does digital disruption reshape the hospitality sector across three dimensions?",
                options: [
                    "It disrupts guest behavior, the relationship between hostels/hotels and guests, and competitive dynamics among providers",
                    "It replaces physical hotel beds with virtual reality headsets, eliminates tourism taxes, and bans online guest reviews",
                    "It forces all boutique hostels to merge into state monopolies, standardizes room pricing, and removes mobile check-in",
                    "It restricts hotel bookings to travel agents, prohibits peer-to-peer home sharing, and eliminates dynamic pricing"
                ],
                answer: 0,
                explanation: "Disruptive Digital Innovation in hospitality transforms three areas: guest behavior, the relationship between hospitality providers (e.g., hostels) and guests, and industry competition."
            },
            {
                id: 318,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "Beyond hospitality, which two operational transformations are highlighted as classic examples of Disruptive Digital Innovations (DDI)?",
                options: [
                    "Automated processes in advertising and robots operating on the manufacturing factory floor",
                    "Hand-written accounting ledgers in banking and door-to-door encyclopedia sales in publishing",
                    "Steam-powered locomotives in freight rail and analog telegraph lines in telecommunications",
                    "Manual paper ticketing in airlines and physical VHS tape rentals in home entertainment"
                ],
                answer: 0,
                explanation: "The DDI slides highlight hospitality disruption alongside automated processes in advertising and robots on the factory floor in manufacturing."
            },
            {
                id: 319,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Why does business scalability favor digital subscriptions over physical product sales as demand expands?",
                options: [
                    "Digital subscriptions serve additional customers without sacrificing performance while the marginal cost per extra user falls",
                    "Digital subscriptions require proportional increases in raw-material mining and physical warehouse square footage per user",
                    "Digital subscriptions eliminate all upfront software engineering costs and require zero cloud server maintenance",
                    "Digital subscriptions legally exempt firms from customer privacy regulations and cross-border value-added taxes"
                ],
                answer: 0,
                explanation: "Scalability is the ability to grow capacity to meet demand without sacrificing performance/efficiency, where the extra cost of serving each additional customer falls rather than remaining constant or rising."
            },
            {
                id: 320,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "In the context of digital platforms in emerging markets like India, what structural demographic shift is accelerating Digital Business for Ethics?",
                options: [
                    "Rural regions now account for over 57% of India's 958 million active internet users and are growing nearly four times faster than urban areas",
                    "Internet access has contracted exclusively to high-income urban enclaves while rural mobile adoption has fallen below 5%",
                    "Desktop personal computers in corporate offices have completely replaced mobile phones as the sole internet access device",
                    "Government regulations have banned vernacular-language health platforms in favor of English-only academic textbooks"
                ],
                answer: 0,
                explanation: "Data from 2026 shows India reached 958 million active internet users, with rural areas accounting for over 57% and growing nearly four times faster than urban India, expanding reach for social-impact platforms."
            },
            {
                id: 321,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "In Bharadwaj et al.'s (2013) definition, what distinguishes 'Digital Business Strategy' from traditional IT functional strategy?",
                options: [
                    "It is an overarching organizational strategy formulated and executed by leveraging digital resources to create differential value",
                    "It is a subordinate departmental budget focused strictly on procuring office desktop hardware and maintaining email servers",
                    "It is a short-term promotional tactic aimed exclusively at increasing click-through rates on banner advertisements",
                    "It is a compliance checklist designed solely to pass annual financial audits without altering core business models"
                ],
                answer: 0,
                explanation: "Bharadwaj et al. (2013, p. 472) define digital business strategy as 'organizational strategy formulated and executed by leveraging digital resources to create differential value.'"
            },
            {
                id: 322,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "How do the three ethical issues identified for Amazon's digital transformation span internal, consumer, and societal stakeholders?",
                options: [
                    "Labor practices affect workers, data privacy affects consumers, and delivery emissions/carbon data centers affect the environment",
                    "Content censorship affects filmmakers, housing shortages affect local tenants, and hotel tax parity affects municipalities",
                    "Tokenism affects co-creating gamers, paradox of choice affects crowdsourcing solvers, and role conflict affects consultants",
                    "Inaccurate MRP inputs affect suppliers, ransomware affects machine controllers, and free returns affect reverse logistics"
                ],
                answer: 0,
                explanation: "Amazon's digital transformation raises ethical scrutiny across labor practices (workers), data privacy (customers), and the environmental impact of delivery operations and carbon-fueled data centers (society/planet)."
            },
            {
                id: 323,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "Why does Starbucks' mobile order-and-pay and loyalty ecosystem illustrate the ethical tension between convenience and data governance?",
                options: [
                    "Seamless personalized offers rely on extensive behavioral data collection, raising concerns around privacy and informed customer consent",
                    "Pre-ordering drinks via mobile apps forces baristas to work without safety equipment while increasing plastic cup waste",
                    "Loyalty points are traded on unregulated cryptocurrency exchanges that expose customer bank accounts to ransomware",
                    "Mobile payments eliminate physical stores entirely, causing mass unemployment among urban commercial real-estate landlords"
                ],
                answer: 0,
                explanation: "While Starbucks' app streamlines ordering and loyalty rewards, using customer data for targeted marketing and personalized offers raises ethical questions of privacy and informed consent."
            },
            {
                id: 324,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "In the Moderna case, where across the value chain did digitalization occur beyond initial R&D sequence design?",
                options: [
                    "Across manufacturing, automation, artificial intelligence, and regulatory processes",
                    "Exclusively in consumer-facing social media advertising and retail pharmacy loyalty apps",
                    "Solely in third-party drone delivery and automated supermarket self-checkout kiosks",
                    "Strictly in manual spreadsheet accounting and physical paper archiving of clinical notes"
                ],
                answer: 0,
                explanation: "At Moderna, digitalization spanned R&D, manufacturing, automation, artificial intelligence, and regulatory processes."
            },
            {
                id: 325,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Medium",
                question: "What core ethical dilemma summarizes the managerial challenge of automation in digital operations?",
                options: [
                    "Just because an organization has the technical capability to automate a task does not automatically mean it ethically should",
                    "Automation is ethical only when it eliminates 100% of human oversight and maximizes short-term quarterly dividends",
                    "Organizations are legally required to automate every repetitive process regardless of worker displacement or safety",
                    "Ethical accountability for automated harm rests solely with the external software vendor rather than the deploying firm"
                ],
                answer: 0,
                explanation: "The central ethical question in digital operations is: 'Just because an organisation can automate something, should it?'—requiring managers to weigh people, privacy, safety/accountability, and planet/suppliers."
            },
            {
                id: 326,
                topic: "Digital Transformation, Industry 5.0 & Ethics",
                difficulty: "Hard",
                question: "When an automated algorithm or factory robot makes a decision that injures a worker or harms a consumer, which ethical dimension of digital operations is directly implicated?",
                options: [
                    "Safety and accountability—determining who is responsible when an automated decision causes harm",
                    "Phygital showrooming—measuring how often shoppers inspect goods offline before buying online",
                    "Frugal innovation—evaluating how limited resources are improvised into low-cost rural tools",
                    "Utilitarian product design—assessing whether a commodity satisfies basic functional needs"
                ],
                answer: 0,
                explanation: "Under digital operations ethics, 'Safety + Accountability' specifically addresses who bears responsibility if an automated system or decision causes harm."
            },
            {
                id: 327,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "How do the three Digital Business Capabilities—Digital Strategy, Digital Integration, and Digital Control—differ in their organizational roles?",
                options: [
                    "Digital Strategy defines value creation goals via tech; Digital Integration coordinates cross-boundary processes; Digital Control monitors systems to appropriate value",
                    "Digital Strategy manages server hardware maintenance; Digital Integration writes social media posts; Digital Control audits physical warehouse inventory",
                    "Digital Strategy measures past sales trends; Digital Integration predicts future churn; Digital Control prescribes optimal supplier prices",
                    "Digital Strategy protects trademarks and patents; Digital Integration recruits HR talent; Digital Control negotiates bank lines of credit"
                ],
                answer: 0,
                explanation: "Digital strategy is the aim to create new value via digital tech; digital integration establishes linkages coordinating processes within/across boundaries; digital control specifies, monitors, and evaluates formal systems to appropriate value."
            },
            {
                id: 328,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "A global retailer implements standardized APIs and shared ERP workflows that synchronize inventory and order fulfillment across its internal warehouses and external logistics partners. Which capability is this?",
                options: [
                    "Digital integration, establishing linkages that coordinate organizational processes within and across firm boundaries",
                    "Digital control, evaluating formal surveillance metrics to penalize individual employee keystroke slowdowns",
                    "Frugal innovation, improvising low-cost manual workarounds when enterprise IT systems experience outages",
                    "Subversion, covertly undermining partner logistics networks through delayed information sharing"
                ],
                answer: 0,
                explanation: "Digital integration is the degree to which a firm establishes linkages that coordinate organizational processes within and across its boundaries to deliver new forms of value."
            },
            {
                id: 329,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "Which sequence correctly matches the four levels of Data Analytics to the core analytical question each answers?",
                options: [
                    "Descriptive (What is happening?), Diagnostic (Why is it happening?), Predictive (What may happen?), Prescriptive (What is the best response?)",
                    "Descriptive (Why did it fail?), Diagnostic (What is the best fix?), Predictive (What happened yesterday?), Prescriptive (Who caused the error?)",
                    "Descriptive (What may happen next?), Diagnostic (What is happening now?), Predictive (What is the best action?), Prescriptive (Why did sales drop?)",
                    "Descriptive (How to automate?), Diagnostic (Where to outsource?), Predictive (When to patent?), Prescriptive (Which rival to acquire?)"
                ],
                answer: 0,
                explanation: "The four analytics levels are Descriptive (What is happening?), Diagnostic (Why is it happening?), Predictive (What may happen in the future?), and Prescriptive (What is the best response?)."
            },
            {
                id: 330,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "An airline's analytics system detects a 15% drop in bookings on a route, isolates a competitor's fare cut as the root cause, forecasts next month's load factor, and recommends dynamic seat repricing. Which stage represents 'Prescriptive' analytics?",
                options: [
                    "Recommending the optimal dynamic seat repricing action to maximize route revenue",
                    "Detecting the initial 15% drop in historical route bookings over the past week",
                    "Isolating the competitor's recent fare reduction as the root cause of the drop",
                    "Forecasting next month's expected passenger load factor under current trends"
                ],
                answer: 0,
                explanation: "Detecting the drop is Descriptive, finding the cause is Diagnostic, forecasting load factor is Predictive, and recommending the optimal action (repricing) is Prescriptive."
            },
            {
                id: 331,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "Why is 'Data' framed as an external environmental factor in early business analysis (Chapter 1) yet treated as an internal strategic resource in Digital Business Strategy (Chapter 10)?",
                options: [
                    "Once a business acknowledges external data flows and assimilates them into its operations, data becomes an internal asset actively deployed for advantage",
                    "Public data is initially owned by government regulators until a firm purchases permanent copyright ownership over all global internet traffic",
                    "Data begins as a physical tangible machine on the factory floor and gradually depreciates into an intangible accounting liability",
                    "External market data cannot be analyzed by descriptive statistics until a company transitions from a physical store to the metaverse"
                ],
                answer: 0,
                explanation: "Data exists externally in the business environment, but once an organization recognizes its value and assimilates it into its internal operations and capabilities, it becomes a strategic resource actively deployed by the firm."
            },
            {
                id: 332,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Medium",
                question: "In the Resource-Based View (RBV), why do competitors struggle to replicate a firm's sustained competitive advantage even when they can purchase the exact same technology or equipment?",
                options: [
                    "Because rivals cannot easily duplicate the firm's unique 'bundling' of resources and organizationally embedded capabilities",
                    "Because international patent law prohibits any two firms in the same industry from purchasing identical commercial aircraft or servers",
                    "Because tangible physical assets automatically generate rare and inimitable organizational cultures without managerial effort",
                    "Because customers are legally bound by lifetime non-compete contracts after their first purchase from an industry pioneer"
                ],
                answer: 0,
                explanation: "While rivals can copy individual products, processes, or technologies (like WestJet's Boeing 737s), they cannot easily duplicate the unique 'bundling' of resources and embedded capabilities."
            },
            {
                id: 333,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "How do 'Tangible resources', 'Intangible resources', and 'Organizational capabilities' differ in strategic management?",
                options: [
                    "Tangible are physical assets (plants); intangible lack physical presence (patents, brand); capabilities are firm-specific routines deploying resources",
                    "Tangible are employee skills and culture; intangible are factory robots and trucks; capabilities are external macroeconomic market trends",
                    "Tangible are recurring subscription revenues; intangible are one-time usage fees; capabilities are fixed warehouse rental expenses",
                    "Tangible are unpatented open-source software; intangible are physical retail storefronts; capabilities are third-party logistics vendors"
                ],
                answer: 0,
                explanation: "Tangible resources are physical assets (plant, location); intangible resources have no physical presence but create value (brand, patents); capabilities are embedded, firm-specific skills and routines that deploy resources."
            },
            {
                id: 334,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Hard",
                question: "In the WestJet VRIN analysis, why was its fuel-efficient Boeing 737 Next Generation fleet classified under 'Competitive Parity' rather than 'Sustained Competitive Advantage'?",
                options: [
                    "It is competitively valuable for efficiency, but it is not rare because competing airlines can acquire similar aircraft",
                    "It is rare and inimitable, but it fails the value test because fuel-efficient planes increase passenger ticket prices",
                    "It is valuable, rare, and inimitable, but it is easily substituted by high-speed transoceanic passenger ferries",
                    "It lacks any operational value and therefore places the airline at a permanent competitive disadvantage"
                ],
                answer: 0,
                explanation: "In VRIN, a resource that is Valuable (Yes) but not Rare (No) yields Competitive Parity—WestJet's aircraft improve efficiency, but rival airlines can buy the same planes."
            },
            {
                id: 335,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Medium",
                question: "What modification distinguishes the 'VRIO' framework from the earlier 'VRIN' framework?",
                options: [
                    "VRIO replaces 'Non-substitutable' with 'Organized' to emphasize that a firm must be structured effectively to capture resource value",
                    "VRIO replaces 'Valuable' with 'Virtual' to measure whether a company's assets exist exclusively on cloud servers",
                    "VRIO replaces 'Inimitable' with 'Incremental' to prioritize continuous minor upgrades over radical innovation",
                    "VRIO replaces 'Rare' with 'Regulated' to ensure all competitive advantages comply with government antitrust laws"
                ],
                answer: 0,
                explanation: "VRIO advances VRIN by substituting 'Non-substitutable' with 'Organized', highlighting that a firm must be effectively structured and organized to realize and sustain the value of its resources."
            },
            {
                id: 336,
                topic: "Digital Business Capabilities & Analytics",
                difficulty: "Medium",
                question: "How does 'Strategic Management' encompass 'Business Strategy'?",
                options: [
                    "Strategic management is the ongoing set of decisions and actions—scanning, formulation, implementation, and control—that shapes long-run performance",
                    "Strategic management is limited to writing a single-sentence vision statement, whereas business strategy handles daily payroll accounting",
                    "Strategic management applies exclusively to non-profit NGOs, whereas business strategy applies solely to publicly traded tech firms",
                    "Strategic management eliminates the need for environmental scanning once an annual marketing budget has been approved"
                ],
                answer: 0,
                explanation: "While a business strategy is the plan to achieve an aim, strategic management is the full cycle of environmental scanning, strategy formulation, implementation, and evaluation/control determining long-run performance."
            },
            {
                id: 337,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "How does a 'Circular Economy' differ fundamentally from a 'Recycling Economy'?",
                options: [
                    "A circular economy minimizes initial extraction and loops products via repair, reuse, and refurbishment, whereas a recycling economy still relies on heavy 'take-make-use' before recycling",
                    "A circular economy burns all post-consumer plastics for energy recovery, whereas a recycling economy sends electronic waste directly to overseas landfills",
                    "A circular economy applies strictly to digital software licenses, whereas a recycling economy applies exclusively to organic agricultural food waste",
                    "A circular economy eliminates all product maintenance and repair services, whereas a recycling economy prohibits manufacturers from refurbishing components"
                ],
                answer: 0,
                explanation: "As shown in the Circular Economy comparison, a Recycling Economy follows 'Take -> Make -> Use -> Recycle/Waste', whereas a Circular Economy starts with 'Minimal take' and keeps products circulating via Return, Reuse, Repair, and Recycle."
            },
            {
                id: 338,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Medium",
                question: "What does 'WEEE' stand for in circular disruption, and what critical operational step must IT disposal services perform alongside hardware refurbishment?",
                options: [
                    "Waste from Electrical and Electronic Equipment, requiring physical data destruction so sensitive digital data cannot be reconstructed",
                    "Worldwide Environmental Energy Emissions, requiring carbon offset purchases for every international cargo flight",
                    "Warehouse Enterprise Efficiency Engineering, requiring RFID tags on all outgoing retail apparel shipments",
                    "Wireless Electronic Enterprise Exchange, requiring blockchain smart contracts for peer-to-peer electricity trading"
                ],
                answer: 0,
                explanation: "WEEE (Waste from Electrical and Electronic Equipment, totaling 44 million metric tons of unprocessed waste) requires specialized IT disposal, physical hard-drive data destruction, and WEEE Directive compliance."
            },
            {
                id: 339,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "What is the exact four-stage operational sequence of 'Reverse Logistics', and what core managerial dilemma does it pose?",
                options: [
                    "Customer sends back → Inspect condition → Decide (restock/repair) → Recover (resell/recycle), raising the cost problem of who pays when returns are free",
                    "Source raw materials → Manufacture components → Transport to warehouse → Deliver to customer, raising the risk of stockouts during peak seasons",
                    "Gather sales data → Organise by product → Select signals → Synthesise forecast, raising the challenge of incompatible ERP databases",
                    "Define product scope → Identify Tier-1 suppliers → Trace Tier-3 mines → Verify compliance, raising the cost of third-party audits"
                ],
                answer: 0,
                explanation: "Reverse logistics moves goods backward (Customer -> Inspect -> Decide -> Recover) and poses a major cost/margin dilemma over who absorbs transport, sorting, storage, and lost resale value—especially with free returns."
            },
            {
                id: 340,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "In cyber-physical factory security, how do 'Data & Integrity', 'Availability', and 'Physical Safety' represent distinct attack impacts?",
                options: [
                    "Data/integrity involves altering design files; Availability involves ransomware halting machines; Physical safety involves manipulated settings creating hazardous products",
                    "Data/integrity involves slow Wi-Fi checkouts; Availability involves shopping cart abandonment; Physical safety involves ergonomic office chairs",
                    "Data/integrity involves expired trademarks; Availability involves late supplier invoices; Physical safety involves crowded retail store aisles",
                    "Data/integrity involves biased AI hiring ads; Availability involves social media boycotts; Physical safety involves drone battery weight limits"
                ],
                answer: 0,
                explanation: "In cyber-physical systems, attackers can steal/alter design or production data (Data & Integrity), halt scheduling/machines via ransomware (Availability), or manipulate settings to cause physical harm/defective output (Physical Safety)."
            },
            {
                id: 341,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "Which four managerial practices are recommended to reduce cybersecurity risks in cyber-physical manufacturing systems?",
                options: [
                    "Limit access, separate office IT from operational technology (OT), monitor activity, and rehearse recovery",
                    "Merge office email with factory machine controllers, publish source code openly, disable logs, and pay ransoms",
                    "Replace all connected sensors with paper clipboards, ban remote diagnostics, and outsource assembly to Tier-3 mines",
                    "Eliminate user passwords, store CAD blueprints on public cloud drives, and rely solely on cyber insurance"
                ],
                answer: 0,
                explanation: "Managers reduce cyber-physical risk by limiting access, separating office IT from operational technology (OT), continuously monitoring activity, and rehearsing recovery procedures."
            },
            {
                id: 342,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "In the six-step Generic Cyber-Physical Attack Risk Model, how do 'Attack Vector', 'Vulnerability', and 'Attack Consequence' differ?",
                options: [
                    "Attack Vector is how the target is reached (stolen credentials); Vulnerability is the weakness exploited (weak remote access); Attack Consequence is the system alteration",
                    "Attack Vector is the external hacker group; Vulnerability is the financial downtime loss; Attack Consequence is the physical factory robot",
                    "Attack Vector is the firewall software; Vulnerability is the employee training manual; Attack Consequence is the quarterly audit report",
                    "Attack Vector is the customer's mobile app; Vulnerability is the supplier's shipping delay; Attack Consequence is a negative social media review"
                ],
                answer: 0,
                explanation: "The 6-step model progresses from (1) Threat Actor -> (2) Attack Target -> (3) Attack Vector (how reached, e.g., stolen credentials) -> (4) Vulnerability (weakness exploited, e.g., weak remote access) -> (5) Attack Consequence (altered settings) -> (6) Organisational Risk."
            },
            {
                id: 343,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Medium",
                question: "What distinguishes a 'Cobot' (collaborative robot) from a traditional automated industrial robot across the four stages of operational evolution?",
                options: [
                    "Cobots belong to the fourth 'Connected' stage, operating collaboratively with humans in a shared workspace subject to safety assessments",
                    "Cobots belong to the second 'Mechanised' stage, operating inside locked cages where any human proximity automatically shuts down power",
                    "Cobots are purely software-based chatbots that answer customer billing inquiries without any physical mechanical hardware",
                    "Cobots are autonomous aerial drones designed exclusively for long-range military reconnaissance and agricultural crop mapping"
                ],
                answer: 0,
                explanation: "Operations evolved from (1) Manual -> (2) Mechanised -> (3) Automated -> (4) Connected (Data + cobots). A cobot is designed to work alongside people in a shared workspace with proper safety assessments—though 'collaborative' is not risk-free."
            },
            {
                id: 344,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Medium",
                question: "How are Unmanned Aerial Vehicles (UAVs/drones) matched by airframe type to their primary business applications?",
                options: [
                    "Multirotor drones handle inspections and photography, fixed-wing drones handle wide-area mapping, and hybrid drones handle delivery and range",
                    "Multirotor drones handle transoceanic freight, fixed-wing drones handle indoor warehouse picking, and hybrid drones handle underwater cabling",
                    "Multirotor drones replace factory cobots, fixed-wing drones replace RFID readers, and hybrid drones replace cloud data centers",
                    "Multirotor drones operate without battery limits, fixed-wing drones bypass airspace rules, and hybrid drones carry unlimited cargo payloads"
                ],
                answer: 0,
                explanation: "UAV classifications match airframe to task: multirotor for inspections/photos, fixed-wing for mapping, and hybrid for delivery/extended range."
            },
            {
                id: 345,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "In the Walmart + Wing drone delivery case, why do companies not use drones to replace conventional vans and riders for every 'last-mile' delivery?",
                options: [
                    "Drones face strict constraints in payload weight, battery range, weather sensitivity, privacy concerns, and airspace safety regulations",
                    "Drones travel significantly slower than urban delivery vans and cannot navigate to suburban residential driveways",
                    "Consumers refuse to accept drone deliveries unless items are packaged in heavy returnable steel containers",
                    "International trade tariffs prohibit commercial retailers from operating unmanned aircraft within 50 kilometers of local hubs"
                ],
                answer: 0,
                explanation: "Although faster for small local drops, last-mile drones are constrained by limited payload and battery life, weather conditions, privacy issues, and safety/airspace rules."
            },
            {
                id: 346,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "Comparing four digital operations tools—MRP, RFID, AI, and Self-Guided Robotics—which pairing accurately matches each tool to its primary operational risk?",
                options: [
                    "MRP suffers from inaccurate inventory inputs; RFID faces cost and privacy concerns; AI risks bias and low explainability; Robotics faces safety and capital costs",
                    "MRP suffers from airspace weather delays; RFID faces employee keystroke lawsuits; AI risks physical hard-drive shredding; Robotics faces patent expiration",
                    "MRP suffers from social media boycotts; RFID faces paradox of choice; AI risks tokenism backlash; Robotics faces showrooming price erosion",
                    "MRP suffers from rural broadband gaps; RFID faces linear R&D secrecy; AI risks high hotel taxes; Robotics faces lack of vision statements"
                ],
                answer: 0,
                explanation: "Each tool carries distinct operational risks: MRP relies on accurate inventory/demand data; RFID involves cost, integration, and privacy issues; AI faces bias, bad data, and explainability; AMRs involve safety, maintenance, and capital costs."
            },
            {
                id: 347,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "Which pairing matches the four complementary digital operations technologies (IoT, Blockchain, Additive Manufacturing, AI) to their real-world operational use cases?",
                options: [
                    "IoT monitors refrigerated freight temperatures; Blockchain traces food origins; Additive Manufacturing 3D-prints BMW parts; AI runs predictive maintenance",
                    "IoT 3D-prints custom car parts; Blockchain tracks cold-chain sensors; Additive Manufacturing predicts demand; AI issues tamper-evident origin certificates",
                    "IoT negotiates supplier contracts; Blockchain moves warehouse pallets; Additive Manufacturing runs customer chatbots; AI shreds obsolete hard drives",
                    "IoT replaces ERP software; Blockchain automates drone flights; Additive Manufacturing tracks apparel via radio tags; AI designs paper mission statements"
                ],
                answer: 0,
                explanation: "IoT uses sensors for conditions like refrigerated freight temperature; Blockchain provides tamper-evident traceability (food origin); Additive Manufacturing (3D printing) builds BMW components; AI powers demand and predictive maintenance."
            },
            {
                id: 348,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "In the 5-step Supply-Chain Mapping method (Define → Identify → Trace → Connect → Test + Update), what specific action occurs during the 'Trace' step versus the 'Identify' step?",
                options: [
                    "'Identify' lists direct Tier-1 suppliers (e.g., battery assembler), whereas 'Trace' uncovers upstream Tier-2 and Tier-3 suppliers (e.g., cell makers, refiners, mines)",
                    "'Identify' draws geographic arrows for goods and data, whereas 'Trace' defines which single product marks the start and end of the map",
                    "'Identify' audits raw-material mines for child labor, whereas 'Trace' signs direct purchase contracts with final retail store managers",
                    "'Identify' calculates reverse logistics refund rates, whereas 'Trace' forecasts downstream consumer shopping cart abandonment"
                ],
                answer: 0,
                explanation: "Step 02 (Identify) maps direct Tier-1 suppliers, while Step 03 (Trace) looks further upstream to Tier-2, Tier-3, and beyond (such as cell makers, refiners, and mines)."
            },
            {
                id: 349,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "Apple's iPhone supply chain spans thousands of facilities across over 60 countries. Which five strategic benefits explain why firms invest in mapping such complex supply networks?",
                options: [
                    "Visibility beyond Tier 1, resilience against bottlenecks, ethical risk tracing, origin compliance, and operational performance",
                    "Eliminating all external suppliers, avoiding corporate income taxes, replacing human engineers, stopping showrooming, and fixing prices",
                    "Automating social media ads, hosting metaverse concerts, gamifying employee surveillance, reducing audio-guide languages, and patenting raw copper",
                    "Outsourcing mission statements, preventing shopping cart abandonment, eliminating reverse logistics, banning cobots, and monopolizing airfreight"
                ],
                answer: 0,
                explanation: "Companies map supply chains for five reasons: (1) Visibility beyond Tier 1, (2) Resilience against bottlenecks/single-source dependencies, (3) Ethics (labor/environmental risks), (4) Compliance, and (5) Performance (lead times, inventory, costs)."
            },
            {
                id: 350,
                topic: "Cyber-Physical Operations, Reverse Logistics & Circularity",
                difficulty: "Hard",
                question: "In the six challenges of digital supply chains (Climate, Ethical, Cultural, Socio-environmental, Regulatory, Technical), why does digitalization alone fail to eliminate supply-chain risk?",
                options: [
                    "Digitalization improves visibility across partners, but physical weather events, hidden labor abuses, incompatible systems, and regulatory conflicts still persist",
                    "Digitalization completely removes human workers from global logistics, thereby creating legal disputes over robot unionization",
                    "Digitalization forces all Tier-3 raw-material mines to adopt identical national languages and uniform local tax laws",
                    "Digitalization replaces physical ocean freight with instant virtual teleportation, making warehouse inventory planning obsolete"
                ],
                answer: 0,
                explanation: "As the digital supply chain framework emphasizes, digitalization improves visibility across suppliers and logistics, but it does not make climate, ethical, cultural, socio-environmental, regulatory, or technical disruptions disappear."
            }

        ];

window.DBM_PART2_QUESTIONS = QUESTIONS_PART2;
