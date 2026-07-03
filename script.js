const homeView = `
  <section class="hero">
    <div class="hero-badge">.NET 10 · Clean Architecture · Microservices · Vertical Slice</div>
    <h1 class="hero-title">Build production .NET<br />APIs without the boilerplate</h1>
    <p class="hero-subtitle">Define your architecture visually or via CLI. Archneter generates a complete, compilable .NET 10 solution following enterprise best practices — ready to run in seconds.</p>
    <div class="hero-actions">
      <a href="https://www.nuget.org/packages/Archneter" target="_blank" rel="noreferrer" class="btn btn-primary">
        Start building free
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 8px"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </a>
      <a href="#" id="btn-how-it-works" class="btn btn-secondary">View Documentation</a>
    </div>
    <div class="code-window">
      <div class="code-header">
        <div class="mac-dots"><div class="dot dot-red"></div><div class="dot dot-yellow"></div><div class="dot dot-green"></div></div>
        <div class="code-title">Terminal — archneter new CleanApp --arch clean</div>
      </div>
      <div class="code-content">
        <pre><span class="token-comment">// Scaffold a complete Clean Architecture solution</span>

<span class="token-operator">$</span> <span class="token-function">archneter</span> new CleanApp <span class="token-operator">--arch</span> clean <span class="token-operator">--tests</span> true

<span class="token-string">✔</span> Validating project name...
<span class="token-string">✔</span> Generating Domain layer...
<span class="token-string">✔</span> Generating Application layer...
<span class="token-string">✔</span> Generating Infrastructure layer...
<span class="token-string">✔</span> Generating API layer...
<span class="token-string">✔</span> Configuring dependency injection...
<span class="token-string">✔</span> Scaffolding unit tests...

<span class="token-class">Done!</span> Your solution is ready in <span class="token-property">./CleanApp</span></pre>
      </div>
    </div>
  </section>

  <h2 class="section-title">Supported Architectures</h2>
  <section class="arch-grid">
    <div class="arch-card">
      <div class="arch-info">
        <h3>Clean Architecture</h3>
        <p>A classic 4-layer architecture ensuring separation of concerns. Dependencies point inward towards the Domain.</p>
        <span class="arch-command">archneter new App --arch clean</span>
      </div>
      <div class="code-window" style="margin: 0; box-shadow: none;">
         <div class="code-header" style="padding: 12px; background: transparent;"><div class="code-title">Folder Structure</div></div>
         <div class="code-content" style="padding: 16px;">
           <pre style="color: #94A3B8;">
App/
├── App.Domain/        <span class="token-comment"># Entities & Interfaces</span>
├── App.Application/   <span class="token-comment"># CQRS Handlers</span>
├── App.Infrastructure/<span class="token-comment"># EF Core & APIs</span>
└── App.Api/           <span class="token-comment"># Controllers</span></pre>
         </div>
      </div>
    </div>

    <div class="arch-card">
      <div class="arch-info">
        <h3>Vertical Slice Architecture</h3>
        <p>Features are grouped by capabilities rather than technical layers. Maximizes cohesion and minimizes coupling.</p>
        <span class="arch-command">archneter new App --arch verticalslice --features Orders</span>
      </div>
      <div class="code-window" style="margin: 0; box-shadow: none;">
         <div class="code-header" style="padding: 12px; background: transparent;"><div class="code-title">Folder Structure</div></div>
         <div class="code-content" style="padding: 16px;">
           <pre style="color: #94A3B8;">
App.Api/
└── Features/
    └── Orders/
        ├── Commands/
        ├── Queries/
        ├── DTOs/
        └── Endpoints/</pre>
         </div>
      </div>
    </div>

    <div class="arch-card">
      <div class="arch-info">
        <h3>Microservices</h3>
        <p>Scaffolds an API Gateway, Shared Contracts, and multiple microservices with their own internal architectures.</p>
        <span class="arch-command">archneter new App --arch microservices --services Order,Auth</span>
      </div>
      <div class="code-window" style="margin: 0; box-shadow: none;">
         <div class="code-header" style="padding: 12px; background: transparent;"><div class="code-title">Folder Structure</div></div>
         <div class="code-content" style="padding: 16px;">
           <pre style="color: #94A3B8;">
App/
├── ApiGateway/
├── Shared.Contracts/
├── Services/
│   ├── Order.Service/
│   └── Auth.Service/
└── docker-compose.yml</pre>
         </div>
      </div>
    </div>

    <div class="arch-card">
      <div class="arch-info">
        <h3>Modular Monolith</h3>
        <p>A monolithic application separated into distinct modules. Great balance between maintainability and deployment simplicity.</p>
        <span class="arch-command">archneter new App --arch modularmonolith --modules Sales</span>
      </div>
      <div class="code-window" style="margin: 0; box-shadow: none;">
         <div class="code-header" style="padding: 12px; background: transparent;"><div class="code-title">Folder Structure</div></div>
         <div class="code-content" style="padding: 16px;">
           <pre style="color: #94A3B8;">
App/
├── App.Host/
├── App.Shared/
└── Modules/
    └── App.Modules.Sales/
        ├── Core/
        └── Infrastructure/</pre>
         </div>
      </div>
    </div>
  </section>
`;

const howItWorksView = `
  <div class="docs-container" style="padding: 0; padding-top: 40px;">
    <div class="docs-content">
      <h1>Archneter Documentation</h1>
      <p>Archneter is an enterprise-grade, extensible command-line interface (CLI) engineered to accelerate .NET application development. Built upon Microsoft's best practices and <code>Microsoft.Extensions.DependencyInjection</code>, Archneter eliminates manual boilerplate setup by automating the scaffolding of highly cohesive, scalable software architectures.</p>
      
      <div style="margin: 32px 0;">
        <a href="https://www.nuget.org/packages/Archneter" target="_blank" rel="noreferrer" class="btn btn-primary" style="margin-right: 16px;">Install via NuGet</a>
        <div class="code-block" style="display: inline-block; margin: 0; padding: 12px 24px; vertical-align: middle;">dotnet tool install -g Archneter</div>
      </div>

      <h2>Command Catalog</h2>
      <p>Archneter is designed to be as simple or as advanced as you need. Below is the complete catalog of commands.</p>

      <h3>1️⃣ The <code>new</code> Command (Project Scaffolding)</h3>
      <p>Generates a brand-new, production-ready solution from scratch, pre-configured with industry-standard NuGet packages.</p>
      <div class="code-block">archneter new &lt;ProjectName&gt; --arch &lt;type&gt; [options]</div>
      <ul>
        <li><strong>Supported Architectures:</strong> <code>clean</code>, <code>microservices</code>, <code>modularmonolith</code>, <code>verticalslice</code>, <code>n-tier</code></li>
        <li><strong>Examples:</strong>
          <ul>
            <li><code>archneter new CleanApp --arch clean</code> (Simple: Standard Clean Architecture)</li>
            <li><code>archneter new SliceApp --arch verticalslice --features Orders,Cart,Payments --tests true</code> (Intermediate: Vertical Slice)</li>
            <li><code>archneter new DistributedApp --arch microservices --services Order,Product,Identity --tests true</code> (Advanced: Microservices)</li>
            <li><code>archneter new MonolithApp --arch modularmonolith --modules Sales,Catalog --dry-run</code> (Expert: Dry-Run)</li>
          </ul>
        </li>
      </ul>

      <h3>2️⃣ The <code>refactor</code> Command (Intelligent Modernization)</h3>
      <p>Intelligently analyzes an existing legacy codebase (like a monolithic API or an old MVC project) and transforms it into a well-defined target architecture.</p>
      <div class="code-block">archneter refactor --to &lt;architecture&gt; [--dir &lt;path&gt;] [options]</div>
      <ul>
        <li><strong>Supported Targets:</strong> <code>clean</code>, <code>microservices</code>, <code>modularmonolith</code>, <code>verticalslice</code>, <code>n-tier</code>, <code>api</code></li>
        <li><strong>Examples:</strong>
          <ul>
            <li><code>archneter refactor --to clean</code> (Unstructured to Clean Architecture)</li>
            <li><code>archneter refactor --to api --remove-static-files</code> (MVC to Pure Web API)</li>
            <li><code>archneter refactor --to clean --remove-static-files --force</code> (The MVC "Magic Pipeline")</li>
            <li><code>archneter refactor --to clean --deep-refactor</code> (Deep Dependency Extraction)</li>
          </ul>
        </li>
      </ul>

      <h3>3️⃣ The <code>ui</code> Command (Web Dashboard) 🌐</h3>
      <p>Launch an interactive, visually stunning Web Dashboard to configure and generate your architecture from the browser!</p>
      <div class="code-block">archneter ui</div>
      <ul>
        <li><strong>Zero-Touch Configuration:</strong> Select architectures, define microservices/modules, and toggle tests via a beautiful UI.</li>
        <li><strong>Live Console Tracking:</strong> Watch the execution logs live as Archneter builds your project in real-time.</li>
        <li><strong>Speed & Stability:</strong> Lightning-fast generation with automated <code>--no-restore</code> batching.</li>
        <li><strong>Direct Explorer Integration:</strong> Instantly open the generated project folder in your OS file explorer with a single click.</li>
      </ul>

      <h3>4️⃣ The <code>inspect</code> Command (Dependency Inspector) 🔍</h3>
      <p>Analyze and visualize your project's architecture, dependencies, and potential structural issues.</p>
      <div class="code-block">archneter inspect dependencies [ClassName] [options]</div>
      <ul>
        <li><strong><code>--details</code>:</strong> Full dependency information (Injected interfaces, external services).</li>
        <li><strong><code>--used-by</code>:</strong> Discover which classes depend on a specific service.</li>
        <li><strong><code>--circular</code>:</strong> Detect dangerous circular dependencies (A → B → C → A).</li>
        <li><strong><code>--unused</code>:</strong> Find registered DI services that are never injected or used.</li>
        <li><strong><code>--graph</code>:</strong> Generate a visual dependency graph (HTML/SVG) using Mermaid.js.</li>
        <li><strong><code>--stats</code>:</strong> Display architecture statistics (Number of controllers, average dependencies, etc).</li>
      </ul>

      <h3>5️⃣ The <code>help</code> Command (Documentation)</h3>
      <p>Displays the complete list of available CLI commands, options, arguments, and examples directly in your terminal.</p>
      <div class="code-block">archneter help</div>
      
      <h3>6️⃣ The <code>--version</code> Flag</h3>
      <p>Checks the currently installed version of Archneter.</p>
      <div class="code-block">archneter --version</div>

      <hr style="border: 1px solid var(--border-color); margin: 48px 0;" />

      <h2>Architecture Deep Dive</h2>
      
      <h3>Clean Architecture</h3>
      <ul>
        <li><strong>.Domain:</strong> Contains <code>Entities</code>, <code>Enums</code>, <code>Exceptions</code>, and <code>ValueObjects</code>. Zero external dependencies.</li>
        <li><strong>.Application:</strong> Contains <code>Commands</code>, <code>Queries</code>, <code>DTOs</code>, <code>Interfaces</code>, and <code>Validators</code>.</li>
        <li><strong>.Infrastructure:</strong> Contains <code>Data/DbContexts</code>, <code>Repositories</code>, <code>Migrations</code>, and <code>Services</code>.</li>
        <li><strong>.Api:</strong> Contains <code>Controllers</code>, <code>Middlewares</code>, and <code>Extensions</code>.</li>
      </ul>

      <h3>Vertical Slice Architecture</h3>
      <ul>
        <li><strong>Features:</strong> Grouped by domain boundaries (e.g., <code>Orders/</code>, <code>Users/</code>).</li>
        <li><strong>Inside a Feature:</strong> <code>Commands</code>, <code>Queries</code>, <code>Endpoints</code>, and <code>DTOs</code> are collocated to maximize cohesion.</li>
      </ul>

      <h3>Modular Monolith</h3>
      <ul>
        <li><strong>.Host:</strong> The main Web API project that loads all modules.</li>
        <li><strong>.Shared:</strong> Cross-cutting concerns shared across modules.</li>
        <li><strong>Modules:</strong> Each module (e.g., <code>Sales</code>) contains internal <code>Core/</code> and <code>Infrastructure/</code> folders.</li>
      </ul>

      <h3>Microservices</h3>
      <ul>
        <li><strong>ApiGateway:</strong> Configured for routing requests.</li>
        <li><strong>Shared.Contracts:</strong> Message classes and DTOs shared between services.</li>
        <li><strong>Services:</strong> Each service gets its own folder containing an internal architecture.</li>
      </ul>

      <hr style="border: 1px solid var(--border-color); margin: 48px 0;" />

      <h2>🌟 Release Notes</h2>

      <h3>What's New in v1.5.0 (Latest)</h3>
      <ul>
        <li><strong>Dependency Inspector (<code>archneter inspect</code>)</strong>: Added advanced static analysis capabilities powered by Roslyn! You can now analyze dependency trees, detect circular dependencies, find unused services, and generate visual HTML graphs of your C# codebase!</li>
      </ul>

      <h3>What's New in v1.4.0</h3>
      <ul>
        <li><strong>Web UI Dashboard (<code>archneter ui</code>)</strong>: Added a visually stunning, interactive web interface to scaffold architectures directly from the browser. Includes live console tracking, one-click folder opening, and zero-touch configuration.</li>
        <li><strong>Lightning Fast Restores</strong>: Implemented <code>--no-restore</code> batching for NuGet packages, drastically reducing scaffolding time for complex architectures by up to 10x!</li>
        <li><strong>Non-Interactive Execution</strong>: Added the <code>--force</code> flag to skip interactive prompts (Database, Services) and intelligently fallback to defaults, which powers the new UI pipeline.</li>
      </ul>

      <h3>What's New in v1.3.1</h3>
      <ul>
        <li><strong>Main Packages Auto-Injection:</strong> The <code>refactor</code> command now automatically installs essential enterprise NuGet packages (<code>MediatR</code>, <code>FluentValidation</code>, <code>EF Core</code>) into the newly generated architecture layers (Application/Infrastructure) during the refactoring process, matching the robust behavior of the <code>new</code> command!</li>
      </ul>

      <h3>What's New in v1.3.0</h3>
      <ul>
        <li><strong>Intelligent MVC Refactoring & Pipelining:</strong> When refactoring a legacy MVC project to any architecture, Archneter intelligently detects the MVC components, executes a complete cleanup in the background, then seamlessly pipelines the clean API into your requested target architecture!</li>
        <li><strong>Refactoring Report:</strong> After an MVC conversion, Archneter prints a beautiful summary report detailing updated controllers and explicitly warns you about any endpoints that still return <code>View()</code>.</li>
      </ul>

      <h3>What's New in v1.2.1</h3>
      <ul>
        <li><strong>Intelligent Module/Service Inference:</strong> Enhanced heuristics in Microservices and Modular Monolith refactoring to prevent the generation of excessive projects.</li>
        <li><strong>Resilient File Operations:</strong> Robust retry mechanism to handle transient .NET background locks (MSBuild/OmniSharp) preventing IOException crashes.</li>
      </ul>

    </div>
  </div>
`;

const appContent = document.getElementById('app-content');

function navigateToHome(e) {
  if (e) e.preventDefault();
  appContent.innerHTML = homeView;
  window.scrollTo(0, 0);
  
  const btnHowItWorks = document.getElementById('btn-how-it-works');
  if (btnHowItWorks) {
    btnHowItWorks.addEventListener('click', navigateToHowItWorks);
  }
}

function navigateToHowItWorks(e) {
  if (e) e.preventDefault();
  appContent.innerHTML = howItWorksView;
  window.scrollTo(0, 0);
}

document.getElementById('nav-home').addEventListener('click', navigateToHome);
document.getElementById('nav-how-it-works').addEventListener('click', navigateToHowItWorks);

// Load initial view
navigateToHome();
