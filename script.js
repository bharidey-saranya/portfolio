/**
 * BHARIDEY SARANYA - PORTFOLIO INTERACTIVITY
 * High-performance vanilla ES6 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initProjectFilters();
  initApiPlayground();
  initProjectEndpointTriggers();
  initCopyButtons();
  initContactForm();
  initResumeModal();
  initMobileMenu();
  initScrollSpy();
});

/* ==========================================================================
   1. TYPING EFFECT IN HERO SECTION
   ========================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-role');
  if (!typingElement) return;

  const roles = [
    'PHP & Application Developer',
    'Laravel & RESTful API Developer',
    'Python & FastAPI Developer',
    'MySQL Query Optimizer',
    'Full-Stack Application Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 85;
  const deleteSpeed = 40;
  const pauseEnd = 2000;
  const pauseStart = 500;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = pauseStart;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ==========================================================================
   2. INTERACTIVE BACKEND API PLAYGROUND & INSPECTOR
   ========================================================================== */
const API_ENDPOINTS_DATA = {
  'endpoint-healthcare': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '18.4 ms',
    driver: 'MySQL PDO (Prepared Statements)',
    rateLimit: '100 req/min (Active)',
    sql: `<span class="sql-kw">SELECT</span> 
    pi.indent_id, pi.patient_id, p.full_name, 
    pi.ward_no, pi.status,
    it.item_code, it.item_name, pii.quantity_requested,
    inv.available_stock
<span class="sql-kw">FROM</span> patient_indents pi
<span class="sql-kw">JOIN</span> patients p <span class="sql-kw">ON</span> p.id = pi.patient_id
<span class="sql-kw">JOIN</span> patient_indent_items pii <span class="sql-kw">ON</span> pii.indent_id = pi.indent_id
<span class="sql-kw">JOIN</span> items it <span class="sql-kw">ON</span> it.id = pii.item_id
<span class="sql-kw">JOIN</span> inventory inv <span class="sql-kw">ON</span> inv.item_id = it.id <span class="sql-kw">AND</span> inv.branch_id = pi.branch_id
<span class="sql-kw">WHERE</span> pi.indent_code = <span class="sql-val">'IND-8921'</span> 
<span class="sql-kw">AND</span> pi.is_deleted = 0
<span class="sql-comment">/* EXPLAIN: Using index idx_indent_code, 0.0012 sec scan */</span>;`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">200</span>,
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"service"</span>: <span class="json-str">"Techpro Healthcare Engine"</span>,
  <span class="json-key">"timestamp"</span>: <span class="json-str">"2026-09-18T10:30:15Z"</span>,
  <span class="json-key">"data"</span>: <span class="json-brace">{</span>
    <span class="json-key">"indentCode"</span>: <span class="json-str">"IND-8921"</span>,
    <span class="json-key">"patient"</span>: <span class="json-brace">{</span>
      <span class="json-key">"uhid"</span>: <span class="json-str">"MED-HYD-10294"</span>,
      <span class="json-key">"name"</span>: <span class="json-str">"Rajesh Verma"</span>,
      <span class="json-key">"ward"</span>: <span class="json-str">"ICU - Bed 04"</span>
    <span class="json-brace">}</span>,
    <span class="json-key">"medications"</span>: [
      <span class="json-brace">{</span>
        <span class="json-key">"itemCode"</span>: <span class="json-str">"MED-PARACET-IV"</span>,
        <span class="json-key">"itemName"</span>: <span class="json-str">"Paracetamol IV 100ml"</span>,
        <span class="json-key">"qtyRequested"</span>: <span class="json-num">2</span>,
        <span class="json-key">"stockAvailable"</span>: <span class="json-num">140</span>,
        <span class="json-key">"dispenseStatus"</span>: <span class="json-str">"ALLOCATED"</span>
      <span class="json-brace">}</span>
    ],
    <span class="json-key">"approvals"</span>: <span class="json-brace">{</span>
      <span class="json-key">"verifiedByPharmacist"</span>: <span class="json-bool">true</span>,
      <span class="json-key">"digitalSign"</span>: <span class="json-str">"AUTH-RX-99214"</span>
    <span class="json-brace">}</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  },

  'endpoint-warehouse': {
    statusCode: '201 Created',
    statusClass: 'badge-success',
    latency: '22.6 ms',
    driver: 'MySQL InnoDB (Row-Level Locking)',
    rateLimit: '50 req/min (Active)',
    sql: `<span class="sql-kw">START TRANSACTION</span>;
<span class="sql-kw">INSERT INTO</span> goods_receipt_notes 
(grn_number, po_id, vendor_id, challan_ref, received_date, inspector_id)
<span class="sql-kw">VALUES</span> (<span class="sql-val">'GRN-2026-089'</span>, 4012, 189, <span class="sql-val">'DC-90182'</span>, NOW(), 44);

<span class="sql-kw">UPDATE</span> warehouse_stock 
<span class="sql-kw">SET</span> on_hand_qty = on_hand_qty + 500,
    last_received_at = NOW()
<span class="sql-kw">WHERE</span> sku_id = 9102 <span class="sql-kw">AND</span> warehouse_id = 2;

<span class="sql-kw">COMMIT</span>;
<span class="sql-comment">/* Atomic transaction completed, 0 stock drift */</span>`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">201</span>,
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"system"</span>: <span class="json-str">"Ashraya & SVS Warehouse WMS"</span>,
  <span class="json-key">"message"</span>: <span class="json-str">"GRN verified and inventory stock incremented atomically."</span>,
  <span class="json-key">"receiptDetails"</span>: <span class="json-brace">{</span>
    <span class="json-key">"grnNumber"</span>: <span class="json-str">"GRN-2026-089"</span>,
    <span class="json-key">"purchaseOrderRef"</span>: <span class="json-str">"PO-INSOURCE-7721"</span>,
    <span class="json-key">"deliveryChallan"</span>: <span class="json-str">"DC-90182"</span>,
    <span class="json-key">"acceptedQuantity"</span>: <span class="json-num">500</span>,
    <span class="json-key">"rejectedQuantity"</span>: <span class="json-num">0</span>,
    <span class="json-key">"warehouseBin"</span>: <span class="json-str">"ZONE-B / RACK-04 / BIN-12"</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  },

  'endpoint-gst': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '15.2 ms',
    driver: 'MySQL Query Computation Engine',
    rateLimit: '120 req/min (Active)',
    sql: `<span class="sql-kw">SELECT</span> 
    inv.invoice_number,
    SUM(ii.unit_price * ii.quantity) <span class="sql-kw">AS</span> subtotal,
    SUM((ii.unit_price * ii.quantity) * (ii.cgst_rate / 100)) <span class="sql-kw">AS</span> total_cgst,
    SUM((ii.unit_price * ii.quantity) * (ii.sgst_rate / 100)) <span class="sql-kw">AS</span> total_sgst,
    ROUND(SUM(ii.total_amount), 2) <span class="sql-kw">AS</span> grand_total
<span class="sql-kw">FROM</span> invoices inv
<span class="sql-kw">JOIN</span> invoice_items ii <span class="sql-kw">ON</span> ii.invoice_id = inv.id
<span class="sql-kw">WHERE</span> inv.invoice_number = <span class="sql-val">'INV-MED-4491'</span>
<span class="sql-kw">GROUP BY</span> inv.invoice_number;`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">200</span>,
  <span class="json-key">"module"</span>: <span class="json-str">"GST Calculation & Invoicing Engine"</span>,
  <span class="json-key">"data"</span>: <span class="json-brace">{</span>
    <span class="json-key">"invoiceNumber"</span>: <span class="json-str">"INV-MED-4491"</span>,
    <span class="json-key">"taxDetails"</span>: <span class="json-brace">{</span>
      <span class="json-key">"subtotal"</span>: <span class="json-num">12400.00</span>,
      <span class="json-key">"cgst"</span>: <span class="json-num">1116.00</span>, <span class="json-comment">// 9%</span>
      <span class="json-key">"sgst"</span>: <span class="json-num">1116.00</span>, <span class="json-comment">// 9%</span>
      <span class="json-key">"discountApplied"</span>: <span class="json-num">200.00</span>,
      <span class="json-key">"netPayableINR"</span>: <span class="json-num">14432.00</span>
    <span class="json-brace">}</span>,
    <span class="json-key">"compliance"</span>: <span class="json-brace">{</span>
      <span class="json-key">"gstin"</span>: <span class="json-str">"36AAAAA0000A1Z5"</span>,
      <span class="json-key">"irnGenerated"</span>: <span class="json-bool">true</span>
    <span class="json-brace">}</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  },

  'endpoint-school': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '11.8 ms',
    driver: 'Node.js + Express + Prisma ORM',
    rateLimit: '20 req/min (Protected)',
    panelTitle: 'Executed Prisma / SQL Query (RBAC Auth)',
    sql: `<span class="sql-kw">SELECT</span> 
    u.id, u.email, u.password_hash, u.full_name,
    r.role_name, r.permissions
<span class="sql-kw">FROM</span> users u
<span class="sql-kw">JOIN</span> user_roles ur <span class="sql-kw">ON</span> ur.user_id = u.id
<span class="sql-kw">JOIN</span> roles r <span class="sql-kw">ON</span> r.id = ur.role_id
<span class="sql-kw">WHERE</span> u.email = <span class="sql-val">'admin@school.com'</span> 
<span class="sql-kw">AND</span> u.status = <span class="sql-val">'ACTIVE'</span>;`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">200</span>,
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"application"</span>: <span class="json-str">"AcademiaPro School Management"</span>,
  <span class="json-key">"auth"</span>: <span class="json-brace">{</span>
    <span class="json-key">"tokenType"</span>: <span class="json-str">"Bearer"</span>,
    <span class="json-key">"accessToken"</span>: <span class="json-str">"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."</span>,
    <span class="json-key">"expiresIn"</span>: <span class="json-num">86400</span>,
    <span class="json-key">"user"</span>: <span class="json-brace">{</span>
      <span class="json-key">"role"</span>: <span class="json-str">"Admin"</span>,
      <span class="json-key">"modulesCount"</span>: <span class="json-num">17</span>,
      <span class="json-key">"modules"</span>: [<span class="json-str">"Attendance"</span>, <span class="json-str">"Timetable"</span>, <span class="json-str">"Exams"</span>, <span class="json-str">"Fees"</span>, <span class="json-str">"Reports"</span>]
    <span class="json-brace">}</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  },

  'endpoint-omnipost': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '142.3 ms',
    driver: 'FastAPI + asyncio.gather (5 Portals)',
    rateLimit: '60 req/min (Validated)',
    panelTitle: 'Async Multi-Platform Dispatch Pipeline',
    sql: `<span class="sql-comment"># 1. Validate message (&lt;= 200 chars, exact single CTA URL)</span>
<span class="sql-kw">assert</span> len(payload.message) &lt;= 200
cta_url = extract_single_cta_url(payload.message)

<span class="sql-comment"># 2. Fault-tolerant concurrent dispatch to 5 platforms</span>
results = <span class="sql-kw">await</span> asyncio.gather(
    telegram_driver.post(payload),   <span class="sql-comment"># Telegram Bot API</span>
    discord_driver.post(payload),    <span class="sql-comment"># Discord Webhook API</span>
    slack_driver.post(payload),      <span class="sql-comment"># Slack Incoming Webhook</span>
    mastodon_driver.post(payload),   <span class="sql-comment"># Mastodon REST API v1</span>
    reddit_driver.post(payload),     <span class="sql-comment"># Reddit OAuth2 API</span>
    return_exceptions=<span class="sql-val">True</span>
)`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"service"</span>: <span class="json-str">"OMNIPOST-AI Multi-Platform Broadcaster"</span>,
  <span class="json-key">"cta_link"</span>: <span class="json-str">"https://ominipostai.vercel.app"</span>,
  <span class="json-key">"summary"</span>: <span class="json-brace">{</span> <span class="json-key">"total"</span>: <span class="json-num">5</span>, <span class="json-key">"succeeded"</span>: <span class="json-num">5</span>, <span class="json-key">"failed"</span>: <span class="json-num">0</span> <span class="json-brace">}</span>,
  <span class="json-key">"platforms"</span>: [
    <span class="json-brace">{</span> <span class="json-key">"platform"</span>: <span class="json-str">"telegram"</span>, <span class="json-key">"status"</span>: <span class="json-str">"posted"</span>, <span class="json-key">"mode"</span>: <span class="json-str">"live"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"platform"</span>: <span class="json-str">"discord"</span>,  <span class="json-key">"status"</span>: <span class="json-str">"posted"</span>, <span class="json-key">"mode"</span>: <span class="json-str">"live"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"platform"</span>: <span class="json-str">"slack"</span>,    <span class="json-key">"status"</span>: <span class="json-str">"posted"</span>, <span class="json-key">"mode"</span>: <span class="json-str">"live"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"platform"</span>: <span class="json-str">"mastodon"</span>, <span class="json-key">"status"</span>: <span class="json-str">"posted"</span>, <span class="json-key">"mode"</span>: <span class="json-str">"live"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"platform"</span>: <span class="json-str">"reddit"</span>,   <span class="json-key">"status"</span>: <span class="json-str">"posted"</span>, <span class="json-key">"mode"</span>: <span class="json-str">"live"</span> <span class="json-brace">}</span>
  ]
<span class="json-brace">}</span>`
  },

  'endpoint-analysis': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '42.1 ms',
    driver: 'FastAPI + Gemini 3.1 Flash-Lite + LRU Cache',
    rateLimit: '15 req/min (SSRF Protected)',
    panelTitle: 'SSRF-Guarded Extraction & LLM Pipeline',
    sql: `<span class="sql-comment"># 1. SSRF Defense: block loopback, RFC1918 &amp; metadata IPs</span>
validate_safe_public_url(<span class="sql-val">"https://stripe.com"</span>)

<span class="sql-comment"># 2. Check In-Memory LRU TTL Cache (1-hr TTL)</span>
cached = analysis_cache.get(normalized_url)
<span class="sql-kw">if not</span> cached:
    <span class="sql-comment"># 3. Strip script/style/nav -&gt; 80-90% token reduction</span>
    cleaned = extractor.fetch_and_clean(normalized_url, max_chars=7000)
    <span class="sql-comment"># 4. Gemini structured JSON (temperature=0.2)</span>
    cached = <span class="sql-kw">await</span> llm_service.analyze(cleaned)`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"cached"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"model"</span>: <span class="json-str">"gemini-3.1-flash-lite"</span>,
  <span class="json-key">"website"</span>: <span class="json-str">"https://stripe.com/"</span>,
  <span class="json-key">"analysis"</span>: <span class="json-brace">{</span>
    <span class="json-key">"competitors"</span>: [<span class="json-str">"Adyen"</span>, <span class="json-str">"PayPal / Braintree"</span>, <span class="json-str">"Square (Block)"</span>],
    <span class="json-key">"targetSearchQueries"</span>: <span class="json-str">"5 queries mapped across Google, LinkedIn, X, IG, FB"</span>,
    <span class="json-key">"seoImprovement"</span>: <span class="json-str">"Keywords, title tags, meta &amp; content gaps"</span>,
    <span class="json-key">"topServices"</span>: <span class="json-num">5</span>,
    <span class="json-key">"targetAudience"</span>: <span class="json-str">"SaaS founders, developers &amp; enterprise CFOs"</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  },

  'endpoint-taskboard': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '14.6 ms',
    driver: 'Laravel 11 Eloquent + MySQL Transaction',
    rateLimit: 'CSRF Protected (AJAX JSON)',
    panelTitle: 'Atomic Drag-and-Drop Priority Reorder',
    sql: `<span class="sql-kw">START TRANSACTION</span>;
<span class="sql-comment">-- ReorderTasksRequest validated array of task IDs</span>
<span class="sql-kw">UPDATE</span> tasks <span class="sql-kw">SET</span> priority = <span class="sql-val">1</span>, updated_at = NOW() <span class="sql-kw">WHERE</span> id = 14 <span class="sql-kw">AND</span> project_id = 3;
<span class="sql-kw">UPDATE</span> tasks <span class="sql-kw">SET</span> priority = <span class="sql-val">2</span>, updated_at = NOW() <span class="sql-kw">WHERE</span> id = 9  <span class="sql-kw">AND</span> project_id = 3;
<span class="sql-kw">UPDATE</span> tasks <span class="sql-kw">SET</span> priority = <span class="sql-val">3</span>, updated_at = NOW() <span class="sql-kw">WHERE</span> id = 21 <span class="sql-kw">AND</span> project_id = 3;
<span class="sql-kw">COMMIT</span>;
<span class="sql-comment">/* Compound index (project_id, priority) used; 11 PHPUnit tests passing */</span>`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">200</span>,
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"app"</span>: <span class="json-str">"Taskboard · Laravel 11"</span>,
  <span class="json-key">"project"</span>: <span class="json-str">"API Modernization"</span>,
  <span class="json-key">"reordered"</span>: [
    <span class="json-brace">{</span> <span class="json-key">"id"</span>: <span class="json-num">14</span>, <span class="json-key">"priority"</span>: <span class="json-num">1</span>, <span class="json-key">"title"</span>: <span class="json-str">"Add compound DB index"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"id"</span>: <span class="json-num">9</span>,  <span class="json-key">"priority"</span>: <span class="json-num">2</span>, <span class="json-key">"title"</span>: <span class="json-str">"Write feature tests"</span> <span class="json-brace">}</span>,
    <span class="json-brace">{</span> <span class="json-key">"id"</span>: <span class="json-num">21</span>, <span class="json-key">"priority"</span>: <span class="json-num">3</span>, <span class="json-key">"title"</span>: <span class="json-str">"Deploy Vercel build"</span> <span class="json-brace">}</span>
  ]
<span class="json-brace">}</span>`
  },

  'endpoint-voting': {
    statusCode: '200 OK',
    statusClass: 'badge-success',
    latency: '19.8 ms',
    driver: 'Node.js + Express + MongoDB (Mongoose)',
    rateLimit: 'JWT Bearer Auth (Voter Only)',
    panelTitle: 'Mongoose Atomic One-Vote Enforcement',
    sql: `<span class="sql-comment">// Guard: Admin accounts prohibited; voter can only vote once</span>
<span class="sql-kw">if</span> (user.role === <span class="sql-val">'admin'</span> || user.isVoted) {
    <span class="sql-kw">return</span> res.status(<span class="sql-val">403</span>).json({ error: <span class="sql-val">'Vote not permitted'</span> });
}

candidate.votes.push({ user: userId, votedAt: <span class="sql-kw">new</span> Date() });
candidate.voteCount++;
user.isVoted = <span class="sql-val">true</span>;

<span class="sql-kw">await</span> Promise.all([candidate.save(), user.save()]);`,
    json: `<span class="json-brace">{</span>
  <span class="json-key">"status"</span>: <span class="json-num">200</span>,
  <span class="json-key">"success"</span>: <span class="json-bool">true</span>,
  <span class="json-key">"platform"</span>: <span class="json-str">"CivicVote Digital Voting Platform"</span>,
  <span class="json-key">"message"</span>: <span class="json-str">"Ballot recorded and voter locked successfully."</span>,
  <span class="json-key">"receipt"</span>: <span class="json-brace">{</span>
    <span class="json-key">"candidateId"</span>: <span class="json-str">"cand_66f8a21c"</span>,
    <span class="json-key">"voterStatus"</span>: <span class="json-str">"LOCKED_VOTED"</span>,
    <span class="json-key">"liveVoteCount"</span>: <span class="json-num">142</span>
  <span class="json-brace">}</span>
<span class="json-brace">}</span>`
  }
};

let currentEndpointKey = 'endpoint-healthcare';

function initApiPlayground() {
  const tabs = document.querySelectorAll('.api-tab');
  const runBtn = document.getElementById('run-current-api-btn');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      selectEndpoint(target);
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      triggerApiCallAnimation();
    });
  }
}

function selectEndpoint(key) {
  currentEndpointKey = key;

  // Update tabs visual state
  document.querySelectorAll('.api-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-target') === key);
  });

  const data = API_ENDPOINTS_DATA[key];
  if (!data) return;

  const statusElem = document.getElementById('api-status-code');
  const latencyElem = document.getElementById('api-latency');
  const driverElem = document.getElementById('api-driver');
  const rateLimitElem = document.getElementById('api-rate-limit');
  const sqlTitleElem = document.getElementById('api-sql-title');
  const sqlElem = document.getElementById('api-sql-query');
  const jsonElem = document.getElementById('api-json-response');

  if (statusElem) {
    statusElem.textContent = data.statusCode;
    statusElem.className = `badge ${data.statusClass}`;
  }

  if (driverElem && data.driver) {
    driverElem.textContent = data.driver;
  }

  if (rateLimitElem && data.rateLimit) {
    rateLimitElem.textContent = data.rateLimit;
  }

  if (sqlTitleElem) {
    sqlTitleElem.innerHTML = `<i class="fa-solid fa-database"></i> ${data.panelTitle || 'Executed MySQL Query (Optimized & Indexed)'}`;
  }

  if (latencyElem) {
    // Add realistic subtle jitter
    const baseLatency = parseFloat(data.latency);
    const jitter = (baseLatency + (Math.random() * 2 - 1)).toFixed(1);
    latencyElem.textContent = `${jitter} ms`;
  }

  if (sqlElem) sqlElem.innerHTML = data.sql;
  if (jsonElem) jsonElem.innerHTML = data.json;
}

function triggerApiCallAnimation() {
  const runBtn = document.getElementById('run-current-api-btn');
  const latencyElem = document.getElementById('api-latency');
  const jsonElem = document.getElementById('api-json-response');

  if (!runBtn) return;

  const originalHtml = runBtn.innerHTML;
  runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Executing...';
  runBtn.disabled = true;

  if (jsonElem) {
    jsonElem.style.opacity = '0.4';
  }

  setTimeout(() => {
    runBtn.innerHTML = originalHtml;
    runBtn.disabled = false;
    if (jsonElem) jsonElem.style.opacity = '1';

    // Randomize latency slightly for realism
    const fastLatency = (Math.random() * 8 + 12).toFixed(1);
    if (latencyElem) latencyElem.textContent = `${fastLatency} ms`;

    showToast(`✓ API responded in ${fastLatency}ms with 200 OK!`);
  }, 400);
}

/* ==========================================================================
   3. TRIGGER ENDPOINTS FROM PROJECT CARDS & PROJECT FILTERS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card[data-category]');
  const enterpriseGroup = document.getElementById('enterprise-projects-group');
  const githubGroup = document.getElementById('github-projects-group');
  const githubGrid = document.querySelector('.projects-github-grid');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.toggle('active', b === btn));

      let enterpriseVisible = 0;
      let githubVisible = 0;

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !show);
        if (show) {
          if (enterpriseGroup && enterpriseGroup.contains(card)) enterpriseVisible++;
          if (githubGroup && githubGroup.contains(card)) githubVisible++;
        }
      });

      if (enterpriseGroup) enterpriseGroup.style.display = enterpriseVisible > 0 ? '' : 'none';
      if (githubGroup) githubGroup.style.display = githubVisible > 0 ? '' : 'none';
      if (githubGrid) githubGrid.classList.toggle('is-filtered', filter !== 'all');
    });
  });
}

function initProjectEndpointTriggers() {
  const testBtns = document.querySelectorAll('.test-endpoint-btn');
  const endpointMap = {
    healthcare: 'endpoint-healthcare',
    warehouse: 'endpoint-warehouse',
    school: 'endpoint-school',
    omnipost: 'endpoint-omnipost',
    analysis: 'endpoint-analysis',
    taskboard: 'endpoint-taskboard',
    voting: 'endpoint-voting'
  };

  testBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-endpoint');
      const targetKey = endpointMap[type] || 'endpoint-healthcare';

      selectEndpoint(targetKey);

      // Smooth scroll down to API playground
      const playground = document.getElementById('api-playground');
      if (playground) {
        playground.scrollIntoView({ behavior: 'smooth' });
        triggerApiCallAnimation();
      }
    });
  });
}

/* ==========================================================================
   4. COPY-TO-CLIPBOARD FUNCTIONALITY
   ========================================================================== */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);

        // Visual icon toggle
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = 'fa-solid fa-check';
          setTimeout(() => {
            icon.className = 'fa-regular fa-copy';
          }, 2000);
        }
      }).catch(() => {
        showToast(`Selected: ${textToCopy}`);
      });
    });
  });
}

/* ==========================================================================
   5. CONTACT FORM INTERACTION & CLIENT VALIDATION
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-contact-btn');
  const successBox = document.getElementById('contact-success-box');
  const resetBtn = document.getElementById('reset-contact-form-btn');
  const gmailLink = document.getElementById('success-gmail-link');
  const mailtoLink = document.getElementById('success-mailto-link');
  const copyPreparedBtn = document.getElementById('copy-prepared-btn');
  const userTitle = document.getElementById('success-user-title');
  const userDesc = document.getElementById('success-user-desc');

  // Smooth scroll and focus Name field when clicking any "Contact Me" link
  document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(() => {
        const nameInput = document.getElementById('contact-name');
        if (nameInput) nameInput.focus();
      }, 500);
    });
  });

  if (resetBtn && contactForm && successBox) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      successBox.style.display = 'none';
      contactForm.style.display = 'flex';
      contactForm.reset();
    });
  }

  let latestMessageText = '';

  if (copyPreparedBtn) {
    copyPreparedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!latestMessageText) {
        latestMessageText = 'To: bharideysaranya0809@gmail.com';
      }
      navigator.clipboard.writeText(latestMessageText).then(() => {
        showToast('📋 Formatted message copied to clipboard!');
      }).catch(() => {
        showToast('📋 Message ready to send to bharideysaranya0809@gmail.com');
      });
    });
  }

  function processSubmission(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const name = document.getElementById('contact-name')?.value?.trim();
    const email = document.getElementById('contact-email')?.value?.trim();
    const subject = document.getElementById('contact-subject')?.value?.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('contact-message')?.value?.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill in all required fields (Name, Email, Message).');
      return;
    }

    const emailBody = `Hi Bharidey Saranya,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;
    latestMessageText = `To: bharideysaranya0809@gmail.com\nSubject: [Portfolio Inquiry] ${subject}\n\n${emailBody}`;

    const encodedSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
    const encodedBody = encodeURIComponent(emailBody);

    // 1. Prepare Gmail Web URL (works 100% in browser, never shows blank)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=bharideysaranya0809@gmail.com&su=${encodedSubject}&body=${encodedBody}`;
    
    // 2. Prepare Standard Mailto URL
    const mailtoUrl = `mailto:bharideysaranya0809@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;

    // Update success card actions
    if (gmailLink) gmailLink.href = gmailUrl;
    if (mailtoLink) mailtoLink.href = mailtoUrl;
    if (userTitle) userTitle.textContent = `Thank You, ${name}!`;
    if (userDesc) {
      userDesc.innerHTML = `Your message has been composed. Choose an option below to deliver directly to <strong>bharideysaranya0809@gmail.com</strong>:`;
    }

    // Try background notify to /api/contact if available
    try {
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      }).catch(() => {});
    } catch (_) {}

    // In-place UI transition: hide form, show success state without ANY browser navigation
    if (contactForm) {
      contactForm.style.display = 'none';
    }
    if (successBox) {
      successBox.style.display = 'block';
    }

    showToast(`🎉 Message prepared! Click 'Send via Gmail Web' or choose your app.`);
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', processSubmission);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', processSubmission);
  }
}

/* ==========================================================================
   6. RESUME MODAL & PRINTING
   ========================================================================== */
function initResumeModal() {
  const openBtn = document.getElementById('open-resume-btn');
  const closeBtn = document.getElementById('close-resume-btn');
  const modal = document.getElementById('resume-modal');
  const printBtn = document.getElementById('print-resume-btn');

  if (!modal) return;

  if (openBtn) {
    openBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closeModal();
    });
  }

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   7. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  // Close when clicking any nav link
  navLinks.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });
}

/* ==========================================================================
   8. ACTIVE SCROLLSPY
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-item');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href === `#${currentId}`) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  });
}

/* ==========================================================================
   TOAST HELPER
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
