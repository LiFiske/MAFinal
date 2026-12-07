/* =========================================================================
   THE CONE & CONFETTI CO. — Managerial Accounting Practice Exam
   Full question bank from the instructor's solutions document:
   15 multiple choice (4 pts each) + 7 problems, in the instructor's order.
   (The handed-out "student version" used a 10-MC / 5-problem subset of this.)
   MC answer index is 0-based (0=A).
   ========================================================================= */
window.EXAM = {
  company: "The Cone & Confetti Co.",

  /* ----------------------------- MULTIPLE CHOICE (15) ----------------------------- */
  mc: [
    {
      id: "mc1", topic: "Opportunity cost", points: 4,
      stem: `Which of the following is an example of an <strong>opportunity cost</strong> for
             The Cone &amp; Confetti Co.?`,
      options: [
        "The profit forgone from producing sprinkles when manufacturing capacity is instead used to produce ice cream cones.",
        "The original purchase price of its cone manufacturing equipment.",
        "The additional wages paid to employees to fulfill a special customer order.",
        "The monthly rent paid for its manufacturing facility."
      ],
      answer: 0,
      explanation: `<strong>A</strong> is the opportunity cost — the economic benefit forgone by
        choosing one alternative over another. B is a sunk cost, C is an incremental cost,
        and D is a fixed cost.`
    },
    {
      id: "mc2", topic: "Overhead allocation", points: 4,
      stem: `The company estimates annual manufacturing overhead of <strong>$480,000</strong>, direct
        labor hours of 16,000, and machine hours of 24,000. Overhead is allocated based on
        <strong>machine hours</strong>. A custom order of waffle cones requires $2,400 direct materials,
        $1,800 direct labor, 60 direct labor hours, and 90 machine hours. What is the total
        manufacturing cost of the order?`,
      options: ["$5,400", "$6,900", "$4,200", "$6,000"],
      answer: 3,
      explanation: `Predetermined rate = $480,000 ÷ 24,000 MH = <strong>$20/machine hour</strong>.
        Cost = DM $2,400 + DL $1,800 + applied OH (90 × $20 = $1,800) = <strong>$6,000</strong>.`
    },
    {
      id: "mc3", topic: "Absorption costing & incentives", points: 4,
      stem: `A production manager paid a bonus on operating income proposes increasing ice cream cone
        production despite no expected increase in demand. DM and DL are variable; manufacturing
        overhead is fixed; the company uses <strong>absorption costing</strong>. Which best describes
        the potential impact?`,
      options: [
        "Manufacturing cost per unit will decrease, and total manufacturing costs will decrease.",
        "Manufacturing cost per unit will decrease, and reported operating income may increase despite no improvement in sales.",
        "Manufacturing cost per unit will remain unchanged because customer demand has not increased.",
        "Manufacturing cost per unit will increase, and reported operating income will decrease."
      ],
      answer: 1,
      explanation: `Producing more spreads fixed manufacturing overhead across more units, lowering
        unit cost. Under absorption costing, some fixed overhead stays in <em>unsold inventory</em>
        instead of being expensed, so reported operating income can rise even without more sales.`
    },
    {
      id: "mc11", topic: "Variable costing & break-even", points: 4,
      stem: `Why is a <strong>variable costing</strong> income statement more useful than a full
        (absorption) costing statement when performing <strong>break-even analysis</strong>?`,
      options: [
        "Variable costing excludes fixed manufacturing overhead from operating income.",
        "Full costing treats all manufacturing costs as fixed costs.",
        "Variable costing separates fixed and variable costs, so management can readily determine the contribution margin.",
        "Full costing excludes selling and administrative expenses from operating income."
      ],
      answer: 2,
      explanation: `Break-even analysis needs contribution margin and total fixed costs. Variable
        costing organizes costs by <em>behavior</em> (variable vs. fixed), making both easy to read;
        full costing buries fixed overhead inside product cost.`
    },
    {
      id: "mc12", topic: "Plantwide vs. departmental overhead", points: 4,
      stem: `Overhead is allocated with a <strong>single plantwide rate</strong> on direct labor hours.
        Waffle cones spend heavy time in the high-overhead baking department; rainbow sprinkles spend
        most of their time in the low-overhead packaging department; both use the <em>same</em> total
        direct labor hours per unit. What is the likely impact of the single plantwide rate vs.
        departmental rates?`,
      options: [
        "Waffle cones are overcosted, and rainbow sprinkles are undercosted.",
        "Waffle cones are undercosted, and rainbow sprinkles are overcosted.",
        "Both products are accurately costed because they require the same total direct labor hours.",
        "Both products are undercosted because departmental overhead rates are not used."
      ],
      answer: 1,
      explanation: `A single DLH rate assigns both products the same overhead (same DLH). But waffle
        cones actually consume the costly baking department, so they are <strong>undercosted</strong>;
        rainbow sprinkles (cheap packaging) are <strong>overcosted</strong>.`
    },
    {
      id: "mc4", topic: "Customer profitability", points: 4,
      stem: `The company earned <strong>$40,000</strong> in annual sales from Sweet Scoops. Product
        costs are 70% of sales. Sweet Scoops placed 120 orders, 25% expedited. Order processing is
        $25/order, expedited adds $40/order, and customer relationship management is $2,000/year.
        What is the annual profitability of the account?`,
      options: ["$7,000", "$7,800", "$5,800", "$12,000"],
      answer: 2,
      explanation: `Sales 40,000 − product cost (70% = 28,000) = gross profit 12,000. Less order
        processing (120 × $25 = 3,000), expedited (120 × 25% × $40 = 1,200), and CRM (2,000)
        → <strong>$5,800</strong>.`
    },
    {
      id: "mc13", topic: "Activity-based pricing", points: 4,
      stem: `The company considers <strong>activity-based pricing</strong> — a standard markup plus
        separate fees for expedited orders, custom packaging, and last-minute changes. Which best
        describes a potential benefit <em>and</em> drawback?`,
      options: [
        "It simplifies the pricing structure but reduces management's understanding of customer profitability.",
        "It improves product quality but increases fixed manufacturing costs.",
        "It increases customer profitability by eliminating the costs associated with customer-specific activities.",
        "It encourages customers to reduce costly activities but may negatively affect customer relationships."
      ],
      answer: 3,
      explanation: `Activity-based pricing recovers the cost of customer-specific activities and nudges
        customers to curb them — but the added charges may be perceived negatively or push customers
        to competitors.`
    },
    {
      id: "mc14", topic: "Present value of cash flows", points: 4,
      stem: `A new machine is expected to generate cash savings of <strong>$15,000</strong> at the end
        of each year for five years, plus an <strong>$8,000</strong> salvage value at the end of year 5.
        Required return 10%. What is the present value of the total expected future cash flows?
        (5-yr, 10% annuity factor = 3.790787; year-5 single-sum factor = 0.620921.)`,
      options: ["$56,862", "$61,829", "$64,862", "$83,000"],
      answer: 1,
      explanation: `Annuity: 15,000 × 3.790787 = $56,862. Salvage: 8,000 × 0.620921 = $4,967.
        Total = <strong>$61,829</strong>.`
    },
    {
      id: "mc5", topic: "Sales budget", points: 4,
      stem: `Prior-year Q3 unit sales were 50,000 packages. Management expects a 10% increase in each
        quarter. Current price is $8.00/package, rising 5% beginning in Q3 of the upcoming year.
        What is budgeted <strong>Q3 sales revenue</strong>?`,
      options: ["$462,000", "$420,000", "$440,000", "$460,000"],
      answer: 0,
      explanation: `Budgeted units = 50,000 × 110% = 55,000. Budgeted price = $8.00 × 105% = $8.40.
        Revenue = 55,000 × $8.40 = <strong>$462,000</strong>.`
    },
    {
      id: "mc6", topic: "Direct materials variances", points: 4,
      stem: `Standard: 0.50 lb of flour per package at $2.40/lb. During June the company purchased
        6,000 lb for $15,000 and used 5,200 lb to produce 11,000 packages. What are the direct
        materials <strong>price</strong> and <strong>quantity</strong> variances?`,
      options: [
        "$600 Favorable / $720 Unfavorable",
        "$520 Unfavorable / $720 Favorable",
        "$600 Unfavorable / $1,200 Unfavorable",
        "$600 Unfavorable / $720 Favorable"
      ],
      answer: 3,
      explanation: `Actual price = $15,000 ÷ 6,000 = $2.50. Price variance = ($2.50 − $2.40) × 6,000
        purchased = <strong>$600 Unfavorable</strong>. Standard allowed = 11,000 × 0.50 = 5,500 lb.
        Quantity variance = (5,200 − 5,500) × $2.40 = <strong>$720 Favorable</strong>.`
    },
    {
      id: "mc7", topic: "Return on investment", points: 4,
      stem: `Sales $5,000,000; net income $360,000; interest expense $120,000; total assets $4,800,000;
        noninterest-bearing current liabilities $800,000. Tax rate 25%; required return 12%. What is
        ROI, and how does performance compare to expectations?`,
      options: [
        "9.00% — Below expectations.",
        "11.25% — Below expectations.",
        "12.00% — Meets expectations.",
        "16.07% — Exceeds expectations."
      ],
      answer: 1,
      explanation: `NOPAT = 360,000 + 120,000 × (1 − 0.25) = $450,000. Invested capital =
        4,800,000 − 800,000 = $4,000,000. ROI = 450,000 ÷ 4,000,000 = <strong>11.25%</strong> —
        below the 12% required return.`
    },
    {
      id: "mc15", topic: "Improving ROI", points: 4,
      stem: `Which of the following actions could <strong>improve</strong> the company's return on
        investment (ROI), assuming all other factors remain unchanged?`,
      options: [
        "Increasing operating expenses without increasing sales.",
        "Increasing invested capital without increasing operating income.",
        "Increasing sales while maintaining the same profit margin and invested capital.",
        "Decreasing profit margin while maintaining the same investment turnover."
      ],
      answer: 2,
      explanation: `ROI = profit margin × investment turnover. Increasing sales without increasing
        invested capital raises <em>turnover</em>; with margin unchanged, ROI rises. The other
        options cut margin or raise capital, lowering ROI.`
    },
    {
      id: "mc8", topic: "Statement of cash flows", points: 4,
      stem: `Classify each: (1) Purchased new manufacturing equipment for cash; (2) Received cash
        payments from wholesale customers; (3) Repaid the principal on a long-term bank loan.`,
      options: [
        "Investing outflow / Operating inflow / Financing outflow",
        "Operating outflow / Operating inflow / Financing outflow",
        "Investing outflow / Financing inflow / Operating outflow",
        "Investing outflow / Operating inflow / Investing outflow"
      ],
      answer: 0,
      explanation: `Buying a long-term asset = <strong>investing outflow</strong>; customer receipts =
        <strong>operating inflow</strong>; repaying borrowed principal = <strong>financing outflow</strong>.`
    },
    {
      id: "mc9", topic: "EPS & P/E ratio", points: 4,
      stem: `Net income $480,000; 200,000 common shares outstanding all year; year-end market price
        $36.00; no preferred stock. What are EPS and the P/E ratio?`,
      options: [
        "$1.90 / 18.95",
        "$12.00 / 3.00",
        "$2.40 / 6.67",
        "$2.40 / 15.00"
      ],
      answer: 3,
      explanation: `EPS = 480,000 ÷ 200,000 = <strong>$2.40</strong>. P/E = $36.00 ÷ $2.40 =
        <strong>15.00</strong>.`
    },
    {
      id: "mc10", topic: "Turnover ratios", points: 4,
      stem: `Accounts receivable turnover fell from 8.0 to 6.0; inventory turnover rose from 5.0 to
        7.0; asset turnover stayed 1.5. Which best describes the change in operating efficiency?`,
      options: [
        "Collecting customer payments more quickly but selling inventory more slowly.",
        "Improved both accounts receivable collections and inventory management.",
        "Taking longer to collect customer payments but selling inventory more quickly.",
        "AR and inventory management unchanged because asset turnover is constant."
      ],
      answer: 2,
      explanation: `Lower AR turnover (8.0 → 6.0) means collections are <em>slower</em>; higher
        inventory turnover (5.0 → 7.0) means inventory sells <em>faster</em>.`
    }
  ],

  /* ------------------------------- PROBLEMS (7) -------------------------------- */
  problems: [
    {
      id: "p6", num: 1, title: "Opportunity Costs (Special Order)", points: 10,
      prompt: `
        <p>The company has excess winter capacity and can produce a limited-edition sugar cone for a
           regional ice cream chain. It can fulfill the order <strong>without</strong> affecting existing
           sales or requiring more space or equipment.</p>
        <table class="data"><tbody>
          <tr><td>Estimated sales revenue</td><td>$85,000</td></tr>
          <tr><td>Direct materials</td><td>$22,000</td></tr>
          <tr><td>Additional production labor</td><td>$18,000</td></tr>
          <tr><td>Packaging and shipping</td><td>$5,000</td></tr>
          <tr><td>Allocated factory rent</td><td>$8,000</td></tr>
          <tr><td>Depreciation on existing equipment</td><td>$6,000</td></tr>
          <tr><td>Required product design and setup costs</td><td>$4,000</td></tr>
          <tr><td>Previously incurred product development costs</td><td>$3,000</td></tr>
        </tbody></table>
        <p class="req"><strong>Required:</strong> Calculate the opportunity cost of <em>declining</em>
           the order. Show your work.</p>`,
      solution: `
        <p>Only <strong>incremental</strong> (future, avoidable) items are relevant. Allocated factory
           rent and existing-equipment depreciation don't change; the $3,000 prior development is a
           sunk cost.</p>
        <table class="data"><tbody>
          <tr><td>Incremental revenue</td><td>$85,000</td></tr>
          <tr><td>Direct materials</td><td>(22,000)</td></tr>
          <tr><td>Additional production labor</td><td>(18,000)</td></tr>
          <tr><td>Packaging and shipping</td><td>(5,000)</td></tr>
          <tr><td>Product design and setup costs</td><td>(4,000)</td></tr>
          <tr class="tot"><td>Opportunity cost of declining</td><td>$36,000</td></tr>
        </tbody></table>
        <p>Declining the order forgoes <strong>$36,000</strong> of incremental profit.</p>`
    },
    {
      id: "p7", num: 2, title: "Incremental Analysis (Price Change)", points: 12,
      prompt: `
        <p>For rainbow sprinkles, management may cut the price from <strong>$5.00 to $4.50</strong>,
           expecting annual volume to rise 20%. Current year (80,000 containers produced and sold):</p>
        <table class="data"><tbody>
          <tr><td>Sales revenue</td><td>$400,000</td></tr>
          <tr><td>Direct materials</td><td>$64,000</td></tr>
          <tr><td>Direct labor</td><td>$48,000</td></tr>
          <tr><td>Variable manufacturing overhead</td><td>$24,000</td></tr>
          <tr><td>Fixed manufacturing overhead</td><td>$100,000</td></tr>
          <tr><td>Sales commissions (5% of revenue)</td><td>$20,000</td></tr>
          <tr><td>Fixed administrative expenses</td><td>$40,000</td></tr>
          <tr class="tot"><td>Operating income</td><td>$104,000</td></tr>
        </tbody></table>
        <p>DM and DL are variable; capacity is sufficient. The strategy requires an extra
           <strong>$15,000</strong> of advertising; all other fixed costs are unchanged.</p>
        <p class="req"><strong>Required:</strong> (a) expected change in annual operating income;
           (b) should management implement it?</p>`,
      solution: `
        <p>New volume = 80,000 × 1.20 = 96,000 containers. Work it incrementally:</p>
        <table class="data"><tbody>
          <tr><td>Additional revenue (96,000 × $4.50 = 432,000 − 400,000)</td><td>$32,000</td></tr>
          <tr><td>Additional direct materials (+20%)</td><td>(12,800)</td></tr>
          <tr><td>Additional direct labor (+20%)</td><td>(9,600)</td></tr>
          <tr><td>Additional variable overhead (+20%)</td><td>(4,800)</td></tr>
          <tr><td>Additional sales commissions (5% × 432,000 − 20,000)</td><td>(1,600)</td></tr>
          <tr><td>Additional advertising</td><td>(15,000)</td></tr>
          <tr class="tot"><td>Incremental operating income (loss)</td><td>($11,800)</td></tr>
        </tbody></table>
        <p><strong>b. Do not implement.</strong> Even though volume rises 20% and revenue rises 8%,
           operating income <em>falls</em> by $11,800.</p>`
    },
    {
      id: "p1", num: 3, title: "Multiproduct Cost-Volume-Profit", points: 10,
      prompt: `
        <p>The company makes three products. Management's annual projections:</p>
        <table class="data">
          <thead><tr><th></th><th>Sugar cones</th><th>Waffle cones</th><th>Rainbow sprinkles</th></tr></thead>
          <tbody>
            <tr><td>Projected unit sales</td><td>40,000</td><td>30,000</td><td>50,000</td></tr>
            <tr><td>Selling price / unit</td><td>$4.00</td><td>$6.00</td><td>$5.00</td></tr>
            <tr><td>Direct materials / unit</td><td>$0.80</td><td>$1.20</td><td>$1.00</td></tr>
            <tr><td>Direct labor / unit</td><td>$0.60</td><td>$0.90</td><td>$0.50</td></tr>
            <tr><td>Variable overhead / unit</td><td>$0.60</td><td>$0.90</td><td>$0.50</td></tr>
          </tbody>
        </table>
        <table class="data">
          <tbody>
            <tr><td>Factory rent</td><td>$60,000</td></tr>
            <tr><td>Manufacturing equipment depreciation</td><td>$45,000</td></tr>
            <tr><td>Fixed administrative salaries</td><td>$90,000</td></tr>
            <tr><td>Corporate insurance</td><td>$15,000</td></tr>
            <tr><td>Original purchase price of equipment</td><td>$450,000</td></tr>
          </tbody>
        </table>
        <p>Sales mix stays constant; all within the relevant range.</p>
        <p class="req"><strong>Required:</strong> (a) break-even point in total units;
           (b) total sales revenue to achieve a $140,000 operating profit.</p>`,
      solution: `
        <p><strong>Per-unit contribution margin:</strong> sugar $4−$2 = $2; waffle $6−$3 = $3;
           sprinkles $5−$2 = $3.</p>
        <table class="data">
          <thead><tr><th></th><th>Sugar</th><th>Waffle</th><th>Sprinkles</th><th>Total</th></tr></thead>
          <tbody>
            <tr><td>Units</td><td>40,000</td><td>30,000</td><td>50,000</td><td>120,000</td></tr>
            <tr><td>Total sales</td><td>$160,000</td><td>$180,000</td><td>$250,000</td><td>$590,000</td></tr>
            <tr><td>Total CM</td><td>$80,000</td><td>$90,000</td><td>$150,000</td><td>$320,000</td></tr>
          </tbody>
        </table>
        <p><strong>Fixed costs</strong> = 60,000 + 45,000 + 90,000 + 15,000 = <strong>$210,000</strong>
           (the $450,000 equipment purchase price is excluded — it's a sunk/irrelevant amount).</p>
        <p><strong>a. Break-even units.</strong> Weighted-avg CM/unit = 320,000 ÷ 120,000 = $2.666667.
           BE = 210,000 ÷ 2.666667 = <strong>78,750 units</strong>.</p>
        <p><strong>b. Target-profit sales.</strong> Weighted-avg CM ratio = 320,000 ÷ 590,000 =
           54.237288%. Required sales = (210,000 + 140,000) ÷ 0.54237288 =
           <strong>$645,313</strong> (rounded).</p>`
    },
    {
      id: "p2", num: 4, title: "Full vs. Variable Costing", points: 14,
      prompt: `
        <p>Produced 60,000 packages, sold 50,000 at $12 each. No beginning or WIP inventory.
           Fixed manufacturing overhead is allocated on actual units produced.</p>
        <table class="data">
          <tbody>
            <tr><td>Direct materials / unit</td><td>$2.00</td></tr>
            <tr><td>Direct labor / unit</td><td>$1.50</td></tr>
            <tr><td>Variable manufacturing overhead / unit</td><td>$0.50</td></tr>
            <tr><td>Sales commission / unit sold</td><td>$0.60</td></tr>
            <tr><td>Annual factory rent</td><td>$48,000</td></tr>
            <tr><td>Annual manufacturing equipment depreciation</td><td>$36,000</td></tr>
            <tr><td>Annual production supervisor salaries</td><td>$60,000</td></tr>
            <tr><td>Annual administrative salaries</td><td>$80,000</td></tr>
            <tr><td>Annual corporate office rent</td><td>$20,000</td></tr>
            <tr><td>Annual advertising (fixed)</td><td>$15,000</td></tr>
          </tbody>
        </table>
        <p class="req"><strong>Required:</strong> (a) full (absorption) costing income statement;
           (b) variable costing income statement.</p>`,
      solution: `
        <p>Variable mfg cost/unit = 2.00 + 1.50 + 0.50 = $4.00. Fixed MOH = 48,000 + 36,000 + 60,000 =
           $144,000 → ÷ 60,000 = $2.40/unit. Full mfg cost/unit = $6.40. Variable selling =
           $0.60 × 50,000 = $30,000. Fixed S&amp;A = 80,000 + 20,000 + 15,000 = $115,000.</p>
        <p><strong>a. Full (absorption) costing</strong></p>
        <table class="data"><tbody>
          <tr><td>Sales revenue</td><td>$600,000</td></tr>
          <tr><td>Cost of goods sold (50,000 × $6.40)</td><td>(320,000)</td></tr>
          <tr><td>Gross profit</td><td>$280,000</td></tr>
          <tr><td>Variable selling expenses</td><td>(30,000)</td></tr>
          <tr><td>Fixed selling &amp; administrative</td><td>(115,000)</td></tr>
          <tr class="tot"><td>Operating income</td><td>$135,000</td></tr>
        </tbody></table>
        <p><strong>b. Variable costing</strong></p>
        <table class="data"><tbody>
          <tr><td>Sales revenue</td><td>$600,000</td></tr>
          <tr><td>Variable cost of goods sold (50,000 × $4.00)</td><td>(200,000)</td></tr>
          <tr><td>Variable selling expenses</td><td>(30,000)</td></tr>
          <tr><td>Contribution margin</td><td>$370,000</td></tr>
          <tr><td>Fixed manufacturing overhead</td><td>(144,000)</td></tr>
          <tr><td>Fixed selling &amp; administrative</td><td>(115,000)</td></tr>
          <tr class="tot"><td>Operating income</td><td>$111,000</td></tr>
        </tbody></table>
        <p class="note">The $24,000 difference ($135,000 − $111,000) is the fixed MOH deferred in the
           10,000 units of ending inventory under absorption (10,000 × $2.40).</p>`
    },
    {
      id: "p3", num: 5, title: "Activity-Based Costing", points: 12,
      prompt: `
        <p>Chocolate-dipped waffle cones: 25,000 produced, 23,000 sold, price $15.00, direct materials
           $3.50/unit, direct labor $2.00/unit. Overhead has historically been allocated on direct
           labor hours.</p>
        <table class="data">
          <thead><tr><th>Cost pool</th><th>Annual OH</th><th>Driver</th><th>Company-wide</th><th>This product</th></tr></thead>
          <tbody>
            <tr><td>Equipment setup</td><td>$180,000</td><td>Setups</td><td>300</td><td>75</td></tr>
            <tr><td>Quality control</td><td>$120,000</td><td>Inspections</td><td>1,200</td><td>300</td></tr>
            <tr><td>Production support</td><td>$300,000</td><td>Direct labor hours</td><td>50,000</td><td>5,000</td></tr>
            <tr class="tot"><td>Total</td><td>$600,000</td><td></td><td></td><td></td></tr>
          </tbody>
        </table>
        <p class="req"><strong>Required:</strong> (a) total manufacturing cost per unit under ABC;
           (b) total cost per unit under traditional (DLH) allocation, and explain whether traditional
           over- or under-costs this product. Round per-unit costs to the nearest cent.</p>`,
      solution: `
        <p><strong>a. ABC.</strong> Rates: setup 180,000 ÷ 300 = $600; quality 120,000 ÷ 1,200 = $100;
           support 300,000 ÷ 50,000 = $6. Allocated: $600 × 75 = 45,000; $100 × 300 = 30,000;
           $6 × 5,000 = 30,000 → total $105,000. OH/unit = 105,000 ÷ 25,000 = <strong>$4.20</strong>.
           Total = 3.50 + 2.00 + 4.20 = <strong>$9.70</strong>.</p>
        <p><strong>b. Traditional.</strong> Rate = 600,000 ÷ 50,000 DLH = $12/DLH. Allocated =
           $12 × 5,000 = $60,000 → ÷ 25,000 = $2.40/unit. Total = 3.50 + 2.00 + 2.40 =
           <strong>$7.90</strong>.</p>
        <p>Traditional costing <strong>undercosts</strong> this product by $1.80/unit. The product
           consumes 25% of setups and inspections but only 10% of direct labor hours, so a DLH-only
           rate misses the resources it really uses — risking overstated profitability or mispricing.</p>`
    },
    {
      id: "p4", num: 6, title: "Dropping a Product Line", points: 12,
      prompt: `
        <p>Management is considering discontinuing the sugar cone line. Annual product-line statements:</p>
        <table class="data">
          <thead><tr><th></th><th>Sugar cones</th><th>Waffle cones</th><th>Total</th></tr></thead>
          <tbody>
            <tr><td>Sales revenue</td><td>$400,000</td><td>$600,000</td><td>$1,000,000</td></tr>
            <tr><td>Variable manufacturing costs</td><td>240,000</td><td>300,000</td><td>540,000</td></tr>
            <tr><td>Variable selling expenses</td><td>20,000</td><td>30,000</td><td>50,000</td></tr>
            <tr><td>Contribution margin</td><td>140,000</td><td>270,000</td><td>410,000</td></tr>
            <tr><td>Production salaries (direct fixed)</td><td>80,000</td><td>90,000</td><td>170,000</td></tr>
            <tr><td>Equipment depreciation (direct fixed)</td><td>30,000</td><td>40,000</td><td>70,000</td></tr>
            <tr><td>Product advertising (direct fixed)</td><td>15,000</td><td>20,000</td><td>35,000</td></tr>
            <tr><td>Factory rent (allocated)</td><td>24,000</td><td>36,000</td><td>60,000</td></tr>
            <tr><td>Corporate admin (allocated)</td><td>16,000</td><td>24,000</td><td>40,000</td></tr>
            <tr class="tot"><td>Operating income (loss)</td><td>($25,000)</td><td>$60,000</td><td>$35,000</td></tr>
          </tbody>
        </table>
        <p>If discontinued: waffle volume rises 10% (no change in price, unit variable cost, or its direct
           fixed costs); 75% of sugar production salaries are eliminated; sugar equipment stays idle and
           keeps depreciating; sugar advertising is eliminated; allocated fixed costs are unchanged.</p>
        <p class="req"><strong>Required:</strong> (a) annual financial benefit or cost of discontinuing;
           (b) recommendation.</p>`,
      solution: `
        <p><strong>a. Incremental analysis</strong></p>
        <table class="data"><tbody>
          <tr><td>Lost sugar cone contribution margin</td><td>($140,000)</td></tr>
          <tr><td>Avoidable production salaries ($80,000 × 75%)</td><td>60,000</td></tr>
          <tr><td>Avoidable advertising</td><td>15,000</td></tr>
          <tr><td>Added waffle contribution margin ($270,000 × 10%)</td><td>27,000</td></tr>
          <tr class="tot"><td>Net financial benefit (cost)</td><td>($38,000)</td></tr>
        </tbody></table>
        <p>Equipment depreciation, the remaining 25% of salaries, factory rent, and corporate admin are
           unavoidable, so they're irrelevant.</p>
        <p><strong>b.</strong> <strong>Retain</strong> the sugar cone line. Although it shows a $25,000
           loss, dropping it would reduce company profit by $38,000 — its contribution margin more than
           covers its avoidable costs and helps absorb unavoidable fixed costs.</p>`
    },
    {
      id: "p5", num: 7, title: "Capital Budgeting (NPV)", points: 12,
      prompt: `
        <p>A new custom-sprinkles line needs $240,000 of equipment (4-year life, $40,000 salvage).
           Projections:</p>
        <table class="data">
          <thead><tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th><th>Year 4</th></tr></thead>
          <tbody>
            <tr><td>Sales revenue</td><td>$200,000</td><td>$250,000</td><td>$280,000</td><td>$300,000</td></tr>
            <tr><td>Materials and labor</td><td>100,000</td><td>125,000</td><td>140,000</td><td>150,000</td></tr>
            <tr><td>Other cash operating expenses</td><td>30,000</td><td>35,000</td><td>40,000</td><td>45,000</td></tr>
            <tr><td>Depreciation</td><td>50,000</td><td>50,000</td><td>50,000</td><td>50,000</td></tr>
            <tr><td>Income before taxes</td><td>20,000</td><td>40,000</td><td>50,000</td><td>55,000</td></tr>
            <tr><td>Income taxes (25%)</td><td>5,000</td><td>10,000</td><td>12,500</td><td>13,750</td></tr>
            <tr class="tot"><td>Net income</td><td>$15,000</td><td>$30,000</td><td>$37,500</td><td>$41,250</td></tr>
          </tbody>
        </table>
        <p>Initial working capital $20,000 (recovered end of Year 4). $12,000 was already spent on
           market research. Equipment sold at book value at end of Year 4. Required return 12%;
           cash flows occur at year-end.</p>
        <p class="req"><strong>Required:</strong> (a) NPV (round to nearest dollar);
           (b) recommendation.</p>`,
      solution: `
        <p>Convert net income to cash flow by adding back depreciation; add salvage and working-capital
           recovery in Year 4.</p>
        <table class="data">
          <thead><tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th><th>Year 4</th></tr></thead>
          <tbody>
            <tr><td>Net income</td><td>$15,000</td><td>$30,000</td><td>$37,500</td><td>$41,250</td></tr>
            <tr><td>Add depreciation</td><td>50,000</td><td>50,000</td><td>50,000</td><td>50,000</td></tr>
            <tr><td>Salvage + WC recovery</td><td>—</td><td>—</td><td>—</td><td>60,000</td></tr>
            <tr class="tot"><td>Cash flow</td><td>$65,000</td><td>$80,000</td><td>$87,500</td><td>$151,250</td></tr>
          </tbody>
        </table>
        <table class="data">
          <thead><tr><th>Time</th><th>Cash flow</th><th>PV factor (12%)</th><th>Present value</th></tr></thead>
          <tbody>
            <tr><td>0 — equipment</td><td>($240,000)</td><td>1.000000</td><td>($240,000)</td></tr>
            <tr><td>0 — working capital</td><td>(20,000)</td><td>1.000000</td><td>(20,000)</td></tr>
            <tr><td>1</td><td>65,000</td><td>0.892857</td><td>58,036</td></tr>
            <tr><td>2</td><td>80,000</td><td>0.797194</td><td>63,776</td></tr>
            <tr><td>3</td><td>87,500</td><td>0.711780</td><td>62,281</td></tr>
            <tr><td>4</td><td>151,250</td><td>0.635518</td><td>96,122</td></tr>
            <tr class="tot"><td>Net present value</td><td></td><td></td><td>$20,214</td></tr>
          </tbody>
        </table>
        <p>The $12,000 research is a sunk cost (excluded); selling at book value has no tax effect.</p>
        <p><strong>b.</strong> <strong>Proceed.</strong> The positive NPV (~$20,214) means the project
           earns more than the 12% required return. Management should still weigh the reliability of the
           sales projections and operational risk.</p>`
    }
  ],

  /* ------------------------------ EXAM MODES ------------------------------- */
  /* Indices point into mc[] and problems[] above. mcMin/breakMin/probMin = minutes. */
  modes: {
    full:    { label: "Full exam",    mc: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14], problems: [0,1,2,3,4,5,6],
               mcMin: 60, breakMin: 10, probMin: 80 },
    half:    { label: "Half exam",    mc: [0,1,2,3,4,5,6,7],                     problems: [0,1,2],
               mcMin: 30, breakMin: 5,  probMin: 40 },
    quarter: { label: "Quarter exam", mc: [0,1,2,3],                            problems: [0,1],
               mcMin: 15, breakMin: 3,  probMin: 20 }
  }
};
