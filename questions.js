const worlds = [
    // World 0: OSI & TCP/IP Models
    {
        levels: [
            // Level 0: Learn
            {
                type: "learn",
                lesson: {
                    en: `<h3>The OSI Model: Networking's Blueprint</h3>
                        <p>Imagine building a house. You don't just throw bricks together -- you follow a blueprint with layers: foundation, framing, plumbing, electrical, walls, paint. Networking works the same way!</p>
                        <div class="analogy">Think of the OSI model like a postal system. Each layer handles one job: writing the letter (Application), putting it in an envelope (Presentation), tracking the conversation (Session), choosing mail vs. courier (Transport), adding the address (Network), handing it to the mail truck (Data Link), and the physical road the truck drives on (Physical).</div>
                        <div class="layer-diagram">
                            <div class="layer-row"><span class="layer-num">7</span><span class="layer-name">Application</span><span class="layer-example">HTTP, DNS, FTP</span></div>
                            <div class="layer-row"><span class="layer-num">6</span><span class="layer-name">Presentation</span><span class="layer-example">SSL/TLS, JPEG, encryption</span></div>
                            <div class="layer-row"><span class="layer-num">5</span><span class="layer-name">Session</span><span class="layer-example">Session management</span></div>
                            <div class="layer-row"><span class="layer-num">4</span><span class="layer-name">Transport</span><span class="layer-example">TCP, UDP</span></div>
                            <div class="layer-row"><span class="layer-num">3</span><span class="layer-name">Network</span><span class="layer-example">IP, ICMP, routers</span></div>
                            <div class="layer-row"><span class="layer-num">2</span><span class="layer-name">Data Link</span><span class="layer-example">Ethernet, MAC, switches</span></div>
                            <div class="layer-row"><span class="layer-num">1</span><span class="layer-name">Physical</span><span class="layer-example">Cables, signals, hubs</span></div>
                        </div>
                        <p>The <strong>TCP/IP model</strong> is simpler -- it combines some layers into 4: Application, Transport, Internet, and Network Access (Link).</p>
                        <p><strong>Juniper Connection:</strong> On a Junos device, the command <strong>show interfaces</strong> reveals all these layers at once -- Layer 1 (link up/down), Layer 2 (MAC address), and Layer 3 (IP address). Understanding layers helps you read Junos output!</p>`,
                    zh: `<h3>OSI\u6a21\u578b\uff1a\u7f51\u7edc\u7684\u84dd\u56fe</h3>
                        <p>\u60f3\u8c61\u4e00\u4e0b\u5efa\u623f\u5b50\u3002\u4f60\u4e0d\u4f1a\u968f\u4fbf\u5806\u7816\u5934\u2014\u2014\u4f60\u4f1a\u6309\u7167\u84dd\u56fe\u5206\u5c42\u8fdb\u884c\uff1a\u5730\u57fa\u3001\u6846\u67b6\u3001\u7ba1\u9053\u3001\u7535\u6c14\u3001\u5899\u58c1\u3001\u6cb9\u6f06\u3002\u7f51\u7edc\u4e5f\u662f\u4e00\u6837\uff01</p>
                        <div class="analogy">\u628aOSI\u6a21\u578b\u60f3\u8c61\u6210\u90ae\u653f\u7cfb\u7edf\u3002\u6bcf\u4e00\u5c42\u5904\u7406\u4e00\u4e2a\u4efb\u52a1\uff1a\u5199\u4fe1\uff08\u5e94\u7528\u5c42\uff09\u3001\u88c5\u4fe1\u5c01\uff08\u8868\u793a\u5c42\uff09\u3001\u8ddf\u8e2a\u5bf9\u8bdd\uff08\u4f1a\u8bdd\u5c42\uff09\u3001\u9009\u62e9\u90ae\u5bc4\u65b9\u5f0f\uff08\u4f20\u8f93\u5c42\uff09\u3001\u6dfb\u52a0\u5730\u5740\uff08\u7f51\u7edc\u5c42\uff09\u3001\u4ea4\u7ed9\u90ae\u8f66\uff08\u6570\u636e\u94fe\u8def\u5c42\uff09\u3001\u90ae\u8f66\u884c\u9a76\u7684\u5b9e\u9645\u9053\u8def\uff08\u7269\u7406\u5c42\uff09\u3002</div>
                        <div class="layer-diagram">
                            <div class="layer-row"><span class="layer-num">7</span><span class="layer-name">\u5e94\u7528\u5c42</span><span class="layer-example">HTTP, DNS, FTP</span></div>
                            <div class="layer-row"><span class="layer-num">6</span><span class="layer-name">\u8868\u793a\u5c42</span><span class="layer-example">SSL/TLS, JPEG, \u52a0\u5bc6</span></div>
                            <div class="layer-row"><span class="layer-num">5</span><span class="layer-name">\u4f1a\u8bdd\u5c42</span><span class="layer-example">\u4f1a\u8bdd\u7ba1\u7406</span></div>
                            <div class="layer-row"><span class="layer-num">4</span><span class="layer-name">\u4f20\u8f93\u5c42</span><span class="layer-example">TCP, UDP</span></div>
                            <div class="layer-row"><span class="layer-num">3</span><span class="layer-name">\u7f51\u7edc\u5c42</span><span class="layer-example">IP, ICMP, \u8def\u7531\u5668</span></div>
                            <div class="layer-row"><span class="layer-num">2</span><span class="layer-name">\u6570\u636e\u94fe\u8def\u5c42</span><span class="layer-example">\u4ee5\u592a\u7f51, MAC, \u4ea4\u6362\u673a</span></div>
                            <div class="layer-row"><span class="layer-num">1</span><span class="layer-name">\u7269\u7406\u5c42</span><span class="layer-example">\u7f06\u7ebf\u3001\u4fe1\u53f7\u3001\u96c6\u7ebf\u5668</span></div>
                        </div>
                        <p><strong>TCP/IP\u6a21\u578b</strong>\u66f4\u7b80\u5355\u2014\u2014\u5b83\u5c06\u67d0\u4e9b\u5c42\u5408\u5e76\u4e3a4\u5c42\uff1a\u5e94\u7528\u5c42\u3001\u4f20\u8f93\u5c42\u3001\u7f51\u7edc\u5c42\u548c\u7f51\u7edc\u63a5\u5165\u5c42\uff08\u94fe\u8def\u5c42\uff09\u3002</p>
                        <p><strong>Juniper\u5173\u8054\uff1a</strong>\u5728Junos\u8bbe\u5907\u4e0a\uff0c<strong>show interfaces</strong>\u547d\u4ee4\u540c\u65f6\u663e\u793a\u6240\u6709\u8fd9\u4e9b\u5c42\u6b21\u2014\u2014\u7b2c1\u5c42\uff08\u94fe\u8def\u5f00/\u5173\uff09\u3001\u7b2c2\u5c42\uff08MAC\u5730\u5740\uff09\u548c\u7b2c3\u5c42\uff08IP\u5730\u5740\uff09\u3002\u7406\u89e3\u5c42\u6b21\u5e2e\u52a9\u4f60\u8bfb\u61c2Junos\u8f93\u51fa\uff01</p>`
                },
                questions: [
                    {
                        q: { en: "How many layers does the OSI model have?", zh: "OSI\u6a21\u578b\u6709\u51e0\u5c42\uff1f" },
                        choices: { en: ["4 layers", "5 layers", "7 layers", "10 layers"], zh: ["4\u5c42", "5\u5c42", "7\u5c42", "10\u5c42"] },
                        correct: 2,
                        hint: { en: "Count from Physical at the bottom to Application at the top.", zh: "\u4ece\u5e95\u90e8\u7684\u7269\u7406\u5c42\u6570\u5230\u9876\u90e8\u7684\u5e94\u7528\u5c42\u3002" },
                        explain: { en: "The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.", zh: "OSI\u6a21\u578b\u67097\u5c42\uff1a\u7269\u7406\u5c42\u3001\u6570\u636e\u94fe\u8def\u5c42\u3001\u7f51\u7edc\u5c42\u3001\u4f20\u8f93\u5c42\u3001\u4f1a\u8bdd\u5c42\u3001\u8868\u793a\u5c42\u548c\u5e94\u7528\u5c42\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "In the postal analogy, which layer is like \"choosing whether to send by mail or courier\"?", zh: "\u5728\u90ae\u653f\u7c7b\u6bd4\u4e2d\uff0c\u54ea\u4e00\u5c42\u50cf\u201c\u9009\u62e9\u90ae\u5bc4\u8fd8\u662f\u5feb\u9012\u201d\uff1f" },
                        choices: { en: ["Network Layer", "Transport Layer", "Application Layer", "Session Layer"], zh: ["\u7f51\u7edc\u5c42", "\u4f20\u8f93\u5c42", "\u5e94\u7528\u5c42", "\u4f1a\u8bdd\u5c42"] },
                        correct: 1,
                        hint: { en: "Regular mail is like UDP (no guarantee), courier with tracking is like TCP (reliable). Which layer handles TCP and UDP?", zh: "\u666e\u901a\u90ae\u4ef6\u50cfUDP\uff08\u4e0d\u4fdd\u8bc1\uff09\uff0c\u6709\u8ddf\u8e2a\u7684\u5feb\u9012\u50cfTCP\uff08\u53ef\u9760\uff09\u3002\u54ea\u4e00\u5c42\u5904\u7406TCP\u548cUDP\uff1f" },
                        explain: { en: "The Transport Layer (Layer 4) decides HOW data gets delivered -- reliably (TCP) or fast-and-loose (UDP).", zh: "\u4f20\u8f93\u5c42\uff08\u7b2c4\u5c42\uff09\u51b3\u5b9a\u6570\u636e\u5982\u4f55\u4f20\u9012\u2014\u2014\u53ef\u9760\u5730\uff08TCP\uff09\u8fd8\u662f\u5feb\u901f\u4f46\u4e0d\u4fdd\u8bc1\uff08UDP\uff09\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "How many layers does the TCP/IP model have?", zh: "TCP/IP\u6a21\u578b\u6709\u51e0\u5c42\uff1f" },
                        choices: { en: ["4 layers", "5 layers", "7 layers", "3 layers"], zh: ["4\u5c42", "5\u5c42", "7\u5c42", "3\u5c42"] },
                        correct: 0,
                        hint: { en: "The TCP/IP model is the simpler one. It combines the top 3 OSI layers and the bottom 2 OSI layers.", zh: "TCP/IP\u6a21\u578b\u66f4\u7b80\u5355\u3002\u5b83\u5408\u5e76\u4e86OSI\u9876\u90e83\u5c42\u548c\u5e95\u90e82\u5c42\u3002" },
                        explain: { en: "TCP/IP has 4 layers: Application (OSI 5-7), Transport (OSI 4), Internet (OSI 3), Network Access/Link (OSI 1-2).", zh: "TCP/IP\u67094\u5c42\uff1a\u5e94\u7528\u5c42\uff08OSI 5-7\uff09\u3001\u4f20\u8f93\u5c42\uff08OSI 4\uff09\u3001\u7f51\u7edc\u5c42\uff08OSI 3\uff09\u3001\u7f51\u7edc\u63a5\u5165\u5c42/\u94fe\u8def\u5c42\uff08OSI 1-2\uff09\u3002" },
                        xp: 10
                    }
                ]
            },
            // Level 1: Battle
            {
                type: "battle",
                questions: [
                    {
                        q: { en: "A switch operates at which OSI layer?", zh: "\u4ea4\u6362\u673a\u5de5\u4f5c\u5728OSI\u7684\u54ea\u4e00\u5c42\uff1f" },
                        choices: { en: ["Layer 1 - Physical", "Layer 2 - Data Link", "Layer 3 - Network", "Layer 4 - Transport"], zh: ["\u7b2c1\u5c42 - \u7269\u7406\u5c42", "\u7b2c2\u5c42 - \u6570\u636e\u94fe\u8def\u5c42", "\u7b2c3\u5c42 - \u7f51\u7edc\u5c42", "\u7b2c4\u5c42 - \u4f20\u8f93\u5c42"] },
                        correct: 1,
                        hint: { en: "Switches use MAC addresses. MAC = Media Access Control. Which layer deals with local addressing?", zh: "\u4ea4\u6362\u673a\u4f7f\u7528MAC\u5730\u5740\u3002\u54ea\u4e00\u5c42\u5904\u7406\u672c\u5730\u5bfb\u5740\uff1f" },
                        explain: { en: "Switches operate at Layer 2 (Data Link). They forward frames based on MAC addresses. Juniper EX Series switches are Layer 2/3 devices running Junos!", zh: "\u4ea4\u6362\u673a\u5de5\u4f5c\u5728\u7b2c2\u5c42\uff08\u6570\u636e\u94fe\u8def\u5c42\uff09\u3002Juniper EX\u7cfb\u5217\u4ea4\u6362\u673a\u662f\u8fd0\u884cJunos\u7684\u7b2c2/3\u5c42\u8bbe\u5907\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "A router operates at which OSI layer?", zh: "\u8def\u7531\u5668\u5de5\u4f5c\u5728OSI\u7684\u54ea\u4e00\u5c42\uff1f" },
                        choices: { en: ["Layer 1 - Physical", "Layer 2 - Data Link", "Layer 3 - Network", "Layer 7 - Application"], zh: ["\u7b2c1\u5c42 - \u7269\u7406\u5c42", "\u7b2c2\u5c42 - \u6570\u636e\u94fe\u8def\u5c42", "\u7b2c3\u5c42 - \u7f51\u7edc\u5c42", "\u7b2c7\u5c42 - \u5e94\u7528\u5c42"] },
                        correct: 2,
                        hint: { en: "Routers use IP addresses to make forwarding decisions. IP = Internet Protocol.", zh: "\u8def\u7531\u5668\u4f7f\u7528IP\u5730\u5740\u8fdb\u884c\u8f6c\u53d1\u51b3\u7b56\u3002" },
                        explain: { en: "Routers operate at Layer 3 (Network). Juniper MX Series routers are the backbone of many ISP networks, making millions of Layer 3 forwarding decisions per second.", zh: "\u8def\u7531\u5668\u5de5\u4f5c\u5728\u7b2c3\u5c42\uff08\u7f51\u7edc\u5c42\uff09\u3002Juniper MX\u7cfb\u5217\u8def\u7531\u5668\u662f\u8bb8\u591aISP\u7f51\u7edc\u7684\u9aa8\u5e72\uff0c\u6bcf\u79d2\u505a\u6570\u767e\u4e07\u6b21\u7b2c3\u5c42\u8f6c\u53d1\u51b3\u7b56\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "Which mnemonic helps remember OSI layers from bottom to top? \"Please Do Not Throw Sausage Pizza Away\"", zh: "\u54ea\u4e2a\u8bb0\u5fc6\u53e3\u8bc0\u5e2e\u52a9\u8bb0\u4f4fOSI\u5c42\u6b21\uff08\u4ece\u4e0b\u5230\u4e0a\uff09\uff1f" },
                        choices: {
                            en: ["Physical, Data Link, Network, Transport, Session, Presentation, Application", "Presentation, Data, Network, Transmission, Security, Protocol, Access", "Physical, Digital, Node, Transfer, Socket, Port, API", "Protocol, Data, Network, TCP, SSL, Packet, Application"],
                            zh: ["\u7269\u7406\u3001\u6570\u636e\u94fe\u8def\u3001\u7f51\u7edc\u3001\u4f20\u8f93\u3001\u4f1a\u8bdd\u3001\u8868\u793a\u3001\u5e94\u7528", "\u8868\u793a\u3001\u6570\u636e\u3001\u7f51\u7edc\u3001\u4f20\u8f93\u3001\u5b89\u5168\u3001\u534f\u8bae\u3001\u8bbf\u95ee", "\u7269\u7406\u3001\u6570\u5b57\u3001\u8282\u70b9\u3001\u4f20\u8f93\u3001\u5957\u63a5\u5b57\u3001\u7aef\u53e3\u3001API", "\u534f\u8bae\u3001\u6570\u636e\u3001\u7f51\u7edc\u3001TCP\u3001SSL\u3001\u6570\u636e\u5305\u3001\u5e94\u7528"]
                        },
                        correct: 0,
                        hint: { en: "P=Physical, D=Data Link, N=Network, T=Transport, S=Session, P=Presentation, A=Application", zh: "P=\u7269\u7406, D=\u6570\u636e\u94fe\u8def, N=\u7f51\u7edc, T=\u4f20\u8f93, S=\u4f1a\u8bdd, P=\u8868\u793a, A=\u5e94\u7528" },
                        explain: { en: "\"Please Do Not Throw Sausage Pizza Away\" = Physical, Data Link, Network, Transport, Session, Presentation, Application -- layers 1 through 7!", zh: "\u5bf9\u5e94\u7269\u7406\u5c42\u3001\u6570\u636e\u94fe\u8def\u5c42\u3001\u7f51\u7edc\u5c42\u3001\u4f20\u8f93\u5c42\u3001\u4f1a\u8bdd\u5c42\u3001\u8868\u793a\u5c42\u3001\u5e94\u7528\u5c42\u2014\u2014\u7b2c1\u5230\u7b2c7\u5c42\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "Data at Layer 2 is called a _____, at Layer 3 a _____, and at Layer 4 a _____.", zh: "\u7b2c2\u5c42\u7684\u6570\u636e\u53eb_____\uff0c\u7b2c3\u5c42\u53eb_____\uff0c\u7b2c4\u5c42\u53eb_____\u3002" },
                        choices: { en: ["Frame, Packet, Segment", "Packet, Frame, Segment", "Segment, Packet, Frame", "Bit, Frame, Packet"], zh: ["\u5e27\u3001\u6570\u636e\u5305\u3001\u6bb5", "\u6570\u636e\u5305\u3001\u5e27\u3001\u6bb5", "\u6bb5\u3001\u6570\u636e\u5305\u3001\u5e27", "\u6bd4\u7279\u3001\u5e27\u3001\u6570\u636e\u5305"] },
                        correct: 0,
                        hint: { en: "Think alphabetical-ish: Frame (L2), Packet (L3), Segment (L4). F before P before S.", zh: "\u5e27Frame\uff08L2\uff09\u3001\u5305Packet\uff08L3\uff09\u3001\u6bb5Segment\uff08L4\uff09\u3002" },
                        explain: { en: "Layer 2 = Frames (with MAC), Layer 3 = Packets (with IP), Layer 4 = Segments (with ports). This wrapping process is called encapsulation! In Junos, 'monitor traffic' lets you see these units in real time.", zh: "\u7b2c2\u5c42 = \u5e27\uff08\u5e26MAC\uff09\uff0c\u7b2c3\u5c42 = \u6570\u636e\u5305\uff08\u5e26IP\uff09\uff0c\u7b2c4\u5c42 = \u6bb5\uff08\u5e26\u7aef\u53e3\uff09\u3002\u8fd9\u53eb\u505a\u5c01\u88c5\uff01\u5728Junos\u4e2d\uff0c'monitor traffic'\u8ba9\u4f60\u5b9e\u65f6\u67e5\u770b\u8fd9\u4e9b\u5355\u5143\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "In Junos, 'show interfaces ge-0/0/0' displays information from which OSI layers?", zh: "\u5728Junos\u4e2d\uff0c'show interfaces ge-0/0/0'\u663e\u793a\u54eaOSI\u5c42\u7684\u4fe1\u606f\uff1f" },
                        choices: {
                            en: ["Only Layer 1", "Layers 1, 2, and 3", "Only Layer 3", "Layers 5, 6, and 7"],
                            zh: ["\u4ec5\u7b2c1\u5c42", "\u7b2c1\u3001\u7b2c2\u548c\u7b2c3\u5c42", "\u4ec5\u7b2c3\u5c42", "\u7b2c5\u3001\u7b2c6\u548c\u7b2c7\u5c42"]
                        },
                        correct: 1,
                        hint: { en: "This command shows physical link status, MAC address, AND IP address -- that's three different layers.", zh: "\u8fd9\u4e2a\u547d\u4ee4\u663e\u793a\u7269\u7406\u94fe\u8def\u72b6\u6001\u3001MAC\u5730\u5740\u548cIP\u5730\u5740\u2014\u2014\u8fd9\u662f\u4e09\u4e2a\u4e0d\u540c\u7684\u5c42\u3002" },
                        explain: { en: "show interfaces shows Layer 1 (Physical link up/down, speed), Layer 2 (MAC address, VLAN), and Layer 3 (IP address, MTU). This is why understanding the OSI model helps you read Junos output!", zh: "show interfaces\u663e\u793a\u7b2c1\u5c42\uff08\u7269\u7406\u94fe\u8def\u5f00/\u5173\u3001\u901f\u5ea6\uff09\u3001\u7b2c2\u5c42\uff08MAC\u5730\u5740\u3001VLAN\uff09\u548c\u7b2c3\u5c42\uff08IP\u5730\u5740\u3001MTU\uff09\u3002\u8fd9\u5c31\u662f\u4e3a\u4ec0\u4e48\u7406\u89e3OSI\u6a21\u578b\u80fd\u5e2e\u4f60\u8bfb\u61c2Junos\u8f93\u51fa\uff01" },
                        xp: 15
                    }
                ]
            },
            // Level 2: Boss Fight
            {
                type: "boss",
                questions: [
                    {
                        q: { en: "BOSS FIGHT! A user can ping 8.8.8.8 but can't browse google.com. Which OSI layer is likely the problem?", zh: "BOSS\u6218\uff01\u7528\u6237\u53ef\u4ee5ping 8.8.8.8\u4f46\u65e0\u6cd5\u8bbf\u95eegoogle.com\u3002\u95ee\u9898\u53ef\u80fd\u5728\u54ea\u4e00\u5c42\uff1f" },
                        choices: {
                            en: ["Layer 1 - Physical (cable issue)", "Layer 3 - Network (routing issue)", "Layer 7 - Application (DNS issue)", "Layer 4 - Transport (firewall blocking ports)"],
                            zh: ["\u7b2c1\u5c42 - \u7269\u7406\u5c42", "\u7b2c3\u5c42 - \u7f51\u7edc\u5c42", "\u7b2c7\u5c42 - \u5e94\u7528\u5c42\uff08DNS\u95ee\u9898\uff09", "\u7b2c4\u5c42 - \u4f20\u8f93\u5c42"]
                        },
                        correct: 2,
                        hint: { en: "They CAN reach an IP address. They CAN'T reach a domain name. What translates domain names to IP addresses?", zh: "\u4ed6\u4eec\u80fd\u8bbf\u95eeIP\u5730\u5740\u4f46\u4e0d\u80fd\u8bbf\u95ee\u57df\u540d\u3002\u4ec0\u4e48\u5c06\u57df\u540d\u8f6c\u6362\u4e3aIP\uff1f" },
                        explain: { en: "DNS resolves names to IPs. Since the IP works but the name doesn't, DNS (a Layer 7 service) is the culprit. In Junos, check DNS config with 'show configuration system name-server'.", zh: "DNS\u5c06\u540d\u79f0\u89e3\u6790\u4e3aIP\u3002\u7531\u4e8eIP\u53ef\u7528\u4f46\u540d\u79f0\u4e0d\u53ef\u7528\uff0cDNS\u662f\u95ee\u9898\u6240\u5728\u3002\u5728Junos\u4e2d\uff0c\u7528'show configuration system name-server'\u68c0\u67e5DNS\u914d\u7f6e\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! You plug in a new Ethernet cable but the link light doesn't come on. Which OSI layer should you troubleshoot first?", zh: "BOSS\u6218\uff01\u63d2\u5165\u65b0\u4ee5\u592a\u7f51\u7ebf\u4f46\u94fe\u8def\u706f\u4e0d\u4eae\u3002\u5148\u6392\u67e5\u54ea\u4e00\u5c42\uff1f" },
                        choices: { en: ["Layer 7 - Application", "Layer 3 - Network", "Layer 1 - Physical", "Layer 4 - Transport"], zh: ["\u7b2c7\u5c42", "\u7b2c3\u5c42", "\u7b2c1\u5c42 - \u7269\u7406\u5c42", "\u7b2c4\u5c42"] },
                        correct: 2,
                        hint: { en: "No link light = no physical connection. Start at the bottom of the stack.", zh: "\u6ca1\u6709\u94fe\u8def\u706f = \u6ca1\u6709\u7269\u7406\u8fde\u63a5\u3002\u4ece\u5e95\u90e8\u5f00\u59cb\u3002" },
                        explain: { en: "Layer 1 (Physical) problem. Always troubleshoot bottom-up! In Junos, 'show interfaces terse' quickly reveals which interfaces are physically down -- look for the 'Physical link is Down' status.", zh: "\u7b2c1\u5c42\uff08\u7269\u7406\u5c42\uff09\u95ee\u9898\u3002\u59cb\u7ec8\u81ea\u5e95\u5411\u4e0a\u6392\u67e5\uff01\u5728Junos\u4e2d\uff0c'show interfaces terse'\u5feb\u901f\u663e\u793a\u54ea\u4e9b\u63a5\u53e3\u7269\u7406\u5173\u95ed\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! On a Juniper router, 'show interfaces ge-0/0/0' shows 'Physical link is Up' but 'Protocol inet is Down'. Which layers are affected?", zh: "BOSS\u6218\uff01\u5728Juniper\u8def\u7531\u5668\u4e0a\uff0c'show interfaces ge-0/0/0'\u663e\u793a'Physical link is Up'\u4f46'Protocol inet is Down'\u3002\u54ea\u4e9b\u5c42\u53d7\u5f71\u54cd\uff1f" },
                        choices: {
                            en: ["Layer 1 is broken", "Layer 1 is fine, but Layer 3 (IP) is not configured or has an issue", "All layers are broken", "Layer 7 is the problem"],
                            zh: ["\u7b2c1\u5c42\u574f\u4e86", "\u7b2c1\u5c42\u6b63\u5e38\uff0c\u4f46\u7b2c3\u5c42\uff08IP\uff09\u672a\u914d\u7f6e\u6216\u6709\u95ee\u9898", "\u6240\u6709\u5c42\u90fd\u574f\u4e86", "\u7b2c7\u5c42\u662f\u95ee\u9898"]
                        },
                        correct: 1,
                        hint: { en: "'Physical link is Up' means the cable works (Layer 1 OK). 'Protocol inet' refers to IPv4 -- that's Layer 3.", zh: "'Physical link is Up'\u8868\u793a\u7f06\u7ebf\u6b63\u5e38\uff08\u7b2c1\u5c42OK\uff09\u3002'Protocol inet'\u6307IPv4\u2014\u2014\u90a3\u662f\u7b2c3\u5c42\u3002" },
                        explain: { en: "Physical is up (Layer 1 OK) but inet (IPv4/Layer 3) is down. This usually means no IP address is configured. Fix: 'set interfaces ge-0/0/0 unit 0 family inet address 10.0.0.1/24'. This is a classic Junos troubleshooting scenario!", zh: "\u7269\u7406\u94fe\u8def\u6b63\u5e38\uff08\u7b2c1\u5c42OK\uff09\u4f46inet\uff08IPv4/\u7b2c3\u5c42\uff09\u5173\u95ed\u3002\u901a\u5e38\u8868\u793a\u672a\u914d\u7f6eIP\u5730\u5740\u3002\u4fee\u590d\uff1a'set interfaces ge-0/0/0 unit 0 family inet address 10.0.0.1/24'\u3002\u8fd9\u662f\u7ecf\u5178\u7684Junos\u6545\u969c\u6392\u9664\u573a\u666f\uff01" },
                        xp: 30
                    }
                ],
                junos: {
                    en: "In Junos OS, troubleshooting follows the OSI model bottom-up: 'show interfaces terse' (Layer 1), 'show arp' / 'show ethernet-switching table' (Layer 2), 'show route' (Layer 3). The Junos CLI itself is organized around these layers -- learning OSI is learning to think like a Juniper engineer!",
                    zh: "\u5728Junos OS\u4e2d\uff0c\u6545\u969c\u6392\u9664\u9075\u5faaOSI\u6a21\u578b\u81ea\u5e95\u5411\u4e0a\uff1a'show interfaces terse'\uff08\u7b2c1\u5c42\uff09\u3001'show arp'/'show ethernet-switching table'\uff08\u7b2c2\u5c42\uff09\u3001'show route'\uff08\u7b2c3\u5c42\uff09\u3002Junos CLI\u672c\u8eab\u5c31\u662f\u56f4\u7ed5\u8fd9\u4e9b\u5c42\u6b21\u7ec4\u7ec7\u7684\u2014\u2014\u5b66\u4e60OSI\u5c31\u662f\u5b66\u4e60\u50cfJuniper\u5de5\u7a0b\u5e08\u4e00\u6837\u601d\u8003\uff01"
                }
            }
        ]
    },

    // World 1: Ethernet & MAC Addresses
    {
        levels: [
            {
                type: "learn",
                lesson: {
                    en: `<h3>Ethernet & MAC Addresses: Your Local Network ID</h3>
                        <p>Ethernet is the technology that connects devices on a <strong>local network</strong> (LAN). Think of it as the roads within your neighborhood.</p>
                        <div class="analogy">If IP addresses are like your mailing address (city, street, number), a MAC address is like your fingerprint -- it's a unique physical identity burned into your network card at the factory.</div>
                        <p>A MAC address looks like: <strong>00:1A:2B:3C:4D:5E</strong></p>
                        <p>Key facts:</p>
                        <p>- <strong>48 bits</strong> (6 bytes) long, written in hexadecimal</p>
                        <p>- First 3 bytes = <strong>OUI</strong> (manufacturer ID). Last 3 bytes = unique device ID</p>
                        <p>- Switches build a <strong>MAC address table</strong> by watching which MAC appears on which port</p>
                        <p>- <strong>FF:FF:FF:FF:FF:FF</strong> is the broadcast address -- sends to ALL devices on the LAN</p>
                        <div class="analogy">A switch is like a smart mail sorter in an apartment building. When a letter (frame) arrives, it reads the name (MAC address) and puts it in the right mailbox (port). Over time, it learns which resident lives where!</div>
                        <p><strong>Juniper Connection:</strong> On a Juniper EX switch, 'show ethernet-switching table' reveals the MAC address table -- you can see exactly which MAC was learned on which port. Juniper switches use the same learning process!</p>`,
                    zh: `<h3>\u4ee5\u592a\u7f51\u548cMAC\u5730\u5740\uff1a\u4f60\u7684\u672c\u5730\u7f51\u7edcID</h3>
                        <p>\u4ee5\u592a\u7f51\u662f\u8fde\u63a5<strong>\u672c\u5730\u7f51\u7edc</strong>\uff08LAN\uff09\u4e0a\u8bbe\u5907\u7684\u6280\u672f\u3002\u60f3\u8c61\u5b83\u5c31\u50cf\u5c0f\u533a\u5185\u7684\u9053\u8def\u3002</p>
                        <div class="analogy">\u5982\u679cIP\u5730\u5740\u50cf\u90ae\u5bc4\u5730\u5740\uff0cMAC\u5730\u5740\u5c31\u50cf\u6307\u7eb9\u2014\u2014\u5b83\u662f\u5728\u5de5\u5382\u70e7\u5f55\u5230\u7f51\u5361\u4e2d\u7684\u552f\u4e00\u7269\u7406\u8eab\u4efd\u3002</div>
                        <p>MAC\u5730\u5740\u770b\u8d77\u6765\u50cf\uff1a<strong>00:1A:2B:3C:4D:5E</strong></p>
                        <p>\u5173\u952e\u4e8b\u5b9e\uff1a</p>
                        <p>- <strong>48\u4f4d</strong>\uff086\u5b57\u8282\uff09\u957f\uff0c\u7528\u5341\u516d\u8fdb\u5236\u8868\u793a</p>
                        <p>- \u524d3\u5b57\u8282 = <strong>OUI</strong>\uff08\u5236\u9020\u5546ID\uff09\u3002\u540e3\u5b57\u8282 = \u552f\u4e00\u8bbe\u5907ID</p>
                        <p>- \u4ea4\u6362\u673a\u901a\u8fc7\u89c2\u5bdf\u54ea\u4e2aMAC\u51fa\u73b0\u5728\u54ea\u4e2a\u7aef\u53e3\u6765\u5efa\u7acb<strong>MAC\u5730\u5740\u8868</strong></p>
                        <p>- <strong>FF:FF:FF:FF:FF:FF</strong>\u662f\u5e7f\u64ad\u5730\u5740</p>
                        <div class="analogy">\u4ea4\u6362\u673a\u5c31\u50cf\u516c\u5bd3\u7684\u667a\u80fd\u90ae\u4ef6\u5206\u62e3\u5458\u3002\u5f53\u4fe1\u4ef6\uff08\u5e27\uff09\u5230\u8fbe\u65f6\uff0c\u5b83\u8bfb\u53d6\u540d\u5b57\uff08MAC\u5730\u5740\uff09\u5e76\u653e\u5165\u6b63\u786e\u7684\u4fe1\u7bb1\uff08\u7aef\u53e3\uff09\u3002</div>
                        <p><strong>Juniper\u5173\u8054\uff1a</strong>\u5728Juniper EX\u4ea4\u6362\u673a\u4e0a\uff0c'show ethernet-switching table'\u663e\u793aMAC\u5730\u5740\u8868\u2014\u2014\u4f60\u53ef\u4ee5\u770b\u5230\u54ea\u4e2aMAC\u5728\u54ea\u4e2a\u7aef\u53e3\u4e0a\u5b66\u5230\u7684\u3002</p>`
                },
                questions: [
                    {
                        q: { en: "How many bits is a MAC address?", zh: "MAC\u5730\u5740\u6709\u591a\u5c11\u4f4d\uff1f" },
                        choices: { en: ["32 bits", "48 bits", "64 bits", "128 bits"], zh: ["32\u4f4d", "48\u4f4d", "64\u4f4d", "128\u4f4d"] },
                        correct: 1,
                        hint: { en: "6 bytes, each byte is 8 bits. 6 x 8 = ?", zh: "6\u5b57\u8282\uff0c\u6bcf\u5b57\u8282\u662f8\u4f4d\u30026 x 8 = ?" },
                        explain: { en: "MAC addresses are 48 bits (6 bytes). Written as 6 pairs of hex digits like AA:BB:CC:DD:EE:FF.", zh: "MAC\u5730\u5740\u662f48\u4f4d\uff086\u5b57\u8282\uff09\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "What does a switch do when it receives a frame for a MAC address it doesn't recognize?", zh: "\u4ea4\u6362\u673a\u6536\u5230\u4e0d\u8ba4\u8bc6\u7684MAC\u5730\u5740\u7684\u5e27\u65f6\u600e\u4e48\u505a\uff1f" },
                        choices: {
                            en: ["Drops the frame", "Sends it back to the sender", "Floods it out all ports (except the source)", "Forwards it to the router"],
                            zh: ["\u4e22\u5f03\u8be5\u5e27", "\u53d1\u56de\u53d1\u9001\u8005", "\u6cdb\u6d2a\u5230\u6240\u6709\u7aef\u53e3\uff08\u9664\u6e90\u7aef\u53e3\uff09", "\u8f6c\u53d1\u7ed9\u8def\u7531\u5668"]
                        },
                        correct: 2,
                        hint: { en: "If you don't know which mailbox to use, you put copies in ALL mailboxes.", zh: "\u5982\u679c\u4e0d\u77e5\u9053\u8be5\u7528\u54ea\u4e2a\u4fe1\u7bb1\uff0c\u5c31\u628a\u526f\u672c\u653e\u5165\u6240\u6709\u4fe1\u7bb1\u3002" },
                        explain: { en: "This is called \"flooding.\" The switch sends the frame out every port except where it came from. When the destination replies, the switch learns its MAC-to-port mapping!", zh: "\u8fd9\u53eb\u201c\u6cdb\u6d2a\u201d\u3002\u4ea4\u6362\u673a\u4ece\u9664\u6e90\u7aef\u53e3\u5916\u7684\u6bcf\u4e2a\u7aef\u53e3\u53d1\u51fa\u5e27\u3002\u76ee\u6807\u56de\u590d\u65f6\uff0c\u4ea4\u6362\u673a\u5c31\u5b66\u5230\u4e86\u6620\u5c04\uff01" },
                        xp: 10
                    }
                ]
            },
            {
                type: "battle",
                questions: [
                    {
                        q: { en: "Which address is the Ethernet broadcast address?", zh: "\u54ea\u4e2a\u662f\u4ee5\u592a\u7f51\u5e7f\u64ad\u5730\u5740\uff1f" },
                        choices: { en: ["00:00:00:00:00:00", "FF:FF:FF:FF:FF:FF", "255.255.255.255", "01:00:5E:00:00:00"], zh: ["00:00:00:00:00:00", "FF:FF:FF:FF:FF:FF", "255.255.255.255", "01:00:5E:00:00:00"] },
                        correct: 1,
                        hint: { en: "In hex, F is the maximum digit (15). All F's means \"everyone.\"", zh: "\u5341\u516d\u8fdb\u5236\u4e2d\uff0cF\u662f\u6700\u5927\u6570\u5b57\u3002\u5168F\u8868\u793a\u201c\u6240\u6709\u4eba\u201d\u3002" },
                        explain: { en: "FF:FF:FF:FF:FF:FF is the Layer 2 broadcast. Note: 255.255.255.255 is the Layer 3 (IP) broadcast, not Layer 2!", zh: "FF:FF:FF:FF:FF:FF\u662f\u7b2c2\u5c42\u5e7f\u64ad\u3002\u6ce8\u610f\uff1a255.255.255.255\u662f\u7b2c3\u5c42\uff08IP\uff09\u5e7f\u64ad\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "What does ARP do?", zh: "ARP\u505a\u4ec0\u4e48\uff1f" },
                        choices: {
                            en: ["Translates domain names to IP addresses", "Translates IP addresses to MAC addresses", "Translates MAC addresses to port numbers", "Encrypts network traffic"],
                            zh: ["\u5c06\u57df\u540d\u8f6c\u6362\u4e3aIP\u5730\u5740", "\u5c06IP\u5730\u5740\u8f6c\u6362\u4e3aMAC\u5730\u5740", "\u5c06MAC\u5730\u5740\u8f6c\u6362\u4e3a\u7aef\u53e3\u53f7", "\u52a0\u5bc6\u7f51\u7edc\u6d41\u91cf"]
                        },
                        correct: 1,
                        hint: { en: "ARP = Address Resolution Protocol. You know the IP, but need the physical (MAC) address to send the frame.", zh: "ARP = \u5730\u5740\u89e3\u6790\u534f\u8bae\u3002\u4f60\u77e5\u9053IP\uff0c\u4f46\u9700\u8981MAC\u5730\u5740\u6765\u53d1\u9001\u5e27\u3002" },
                        explain: { en: "ARP resolves IP to MAC. In Junos, 'show arp' displays the ARP table -- essential for troubleshooting Layer 2/3 connectivity issues on Juniper devices.", zh: "ARP\u5c06IP\u89e3\u6790\u4e3aMAC\u3002\u5728Junos\u4e2d\uff0c'show arp'\u663e\u793aARP\u8868\u2014\u2014\u5bf9Juniper\u8bbe\u5907\u4e0a\u6392\u9664\u7b2c2/3\u5c42\u8fde\u63a5\u95ee\u9898\u81f3\u5173\u91cd\u8981\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "The first 3 bytes of a MAC address identify the:", zh: "MAC\u5730\u5740\u7684\u524d3\u4e2a\u5b57\u8282\u6807\u8bc6\uff1a" },
                        choices: { en: ["Device type", "Manufacturer (OUI)", "Network segment", "VLAN membership"], zh: ["\u8bbe\u5907\u7c7b\u578b", "\u5236\u9020\u5546\uff08OUI\uff09", "\u7f51\u7edc\u6bb5", "VLAN\u6210\u5458"] },
                        correct: 1,
                        hint: { en: "OUI = Organizationally Unique Identifier. IEEE assigns these to companies.", zh: "OUI = \u7ec4\u7ec7\u552f\u4e00\u6807\u8bc6\u7b26\u3002IEEE\u5206\u914d\u7ed9\u516c\u53f8\u3002" },
                        explain: { en: "The first 24 bits are the OUI, assigned to manufacturers. Juniper's OUI includes prefixes like 00:05:86, 28:C0:DA, and others. You can identify Juniper gear by its MAC prefix!", zh: "\u524d24\u4f4d\u662fOUI\uff0c\u5206\u914d\u7ed9\u5236\u9020\u5546\u3002Juniper\u7684OUI\u5305\u62ec00:05:86\u300128:C0:DA\u7b49\u524d\u7f00\u3002\u4f60\u53ef\u4ee5\u901a\u8fc7MAC\u524d\u7f00\u8bc6\u522bJuniper\u8bbe\u5907\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "On a Juniper EX switch, which command shows learned MAC addresses and their associated ports?", zh: "\u5728Juniper EX\u4ea4\u6362\u673a\u4e0a\uff0c\u54ea\u4e2a\u547d\u4ee4\u663e\u793a\u5b66\u4e60\u5230\u7684MAC\u5730\u5740\u53ca\u5176\u5173\u8054\u7aef\u53e3\uff1f" },
                        choices: {
                            en: ["show mac-table", "show ethernet-switching table", "show arp", "show interfaces"],
                            zh: ["show mac-table", "show ethernet-switching table", "show arp", "show interfaces"]
                        },
                        correct: 1,
                        hint: { en: "Junos uses the term 'ethernet-switching' for Layer 2 switch operations.", zh: "Junos\u7528'ethernet-switching'\u8868\u793a\u7b2c2\u5c42\u4ea4\u6362\u64cd\u4f5c\u3002" },
                        explain: { en: "'show ethernet-switching table' is the Junos command for viewing the MAC address table. It shows MAC address, VLAN, interface, and whether it was learned dynamically or configured statically.", zh: "'show ethernet-switching table'\u662f\u67e5\u770bMAC\u5730\u5740\u8868\u7684Junos\u547d\u4ee4\u3002\u5b83\u663e\u793aMAC\u5730\u5740\u3001VLAN\u3001\u63a5\u53e3\u4ee5\u53ca\u662f\u52a8\u6001\u5b66\u4e60\u8fd8\u662f\u9759\u6001\u914d\u7f6e\u7684\u3002" },
                        xp: 15
                    }
                ]
            },
            {
                type: "boss",
                questions: [
                    {
                        q: { en: "BOSS FIGHT! Device A (MAC: AA:AA:AA:AA:AA:AA) on port ge-0/0/1 sends a frame to Device B (MAC: BB:BB:BB:BB:BB:BB). The Juniper switch has never seen B's MAC. What happens?", zh: "BOSS\u6218\uff01\u8bbe\u5907A\uff08MAC: AA:AA:AA:AA:AA:AA\uff09\u5728\u7aef\u53e3ge-0/0/1\u4e0a\u53d1\u9001\u5e27\u7ed9\u8bbe\u5907B\uff08MAC: BB:BB:BB:BB:BB:BB\uff09\u3002Juniper\u4ea4\u6362\u673a\u4ece\u672a\u89c1\u8fc7B\u7684MAC\u3002\u53d1\u751f\u4ec0\u4e48\uff1f" },
                        choices: {
                            en: [
                                "Switch learns A on ge-0/0/1, floods frame to all other ports in the VLAN, B replies, switch learns B's port",
                                "Switch drops the frame because it doesn't know where B is",
                                "Switch sends an ARP request to find B first",
                                "Switch sends the frame to the default gateway"
                            ],
                            zh: [
                                "\u4ea4\u6362\u673a\u5b66\u5230A\u5728ge-0/0/1\uff0c\u6cdb\u6d2a\u5e27\u5230VLAN\u5185\u6240\u6709\u5176\u4ed6\u7aef\u53e3\uff0cB\u56de\u590d\uff0c\u4ea4\u6362\u673a\u5b66\u5230B\u7684\u7aef\u53e3",
                                "\u4ea4\u6362\u673a\u4e22\u5f03\u5e27",
                                "\u4ea4\u6362\u673a\u5148\u53d1ARP\u8bf7\u6c42",
                                "\u4ea4\u6362\u673a\u53d1\u7ed9\u9ed8\u8ba4\u7f51\u5173"
                            ]
                        },
                        correct: 0,
                        hint: { en: "Switches learn from SOURCE, flood when destination is UNKNOWN. In Junos, flooding stays within the VLAN.", zh: "\u4ea4\u6362\u673a\u4ece\u6e90\u5730\u5740\u5b66\u4e60\uff0c\u76ee\u6807\u672a\u77e5\u65f6\u6cdb\u6d2a\u3002\u5728Junos\u4e2d\uff0c\u6cdb\u6d2a\u4fdd\u6301\u5728VLAN\u5185\u3002" },
                        explain: { en: "MAC learning in action! Key Junos detail: flooding happens only within the same VLAN, not across all ports. After this exchange, 'show ethernet-switching table' would show both A and B with their respective interfaces.", zh: "MAC\u5b66\u4e60\u5b9e\u6218\uff01Junos\u5173\u952e\u7ec6\u8282\uff1a\u6cdb\u6d2a\u53ea\u5728\u540c\u4e00VLAN\u5185\u53d1\u751f\u3002\u4ea4\u6362\u540e\uff0c'show ethernet-switching table'\u4f1a\u663e\u793aA\u548cB\u53ca\u5176\u5404\u81ea\u7684\u63a5\u53e3\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! You see duplicate MAC addresses on two different ports of your Juniper EX switch. What's the most likely cause?", zh: "BOSS\u6218\uff01\u4f60\u770b\u5230Juniper EX\u4ea4\u6362\u673a\u7684\u4e24\u4e2a\u4e0d\u540c\u7aef\u53e3\u4e0a\u6709\u91cd\u590dMAC\u5730\u5740\u3002\u6700\u53ef\u80fd\u7684\u539f\u56e0\u662f\u4ec0\u4e48\uff1f" },
                        choices: {
                            en: [
                                "A switching loop -- there's likely a redundant path without Spanning Tree",
                                "Two devices happen to have the same MAC (impossible by design)",
                                "The switch firmware is corrupted",
                                "ARP poisoning attack"
                            ],
                            zh: [
                                "\u4ea4\u6362\u73af\u8def\u2014\u2014\u53ef\u80fd\u6709\u5197\u4f59\u8def\u5f84\u4f46\u6ca1\u6709\u751f\u6210\u6811",
                                "\u4e24\u4e2a\u8bbe\u5907\u6070\u597d\u6709\u76f8\u540cMAC\uff08\u8bbe\u8ba1\u4e0a\u4e0d\u53ef\u80fd\uff09",
                                "\u4ea4\u6362\u673a\u56fa\u4ef6\u635f\u574f",
                                "ARP\u6bd2\u5316\u653b\u51fb"
                            ]
                        },
                        correct: 0,
                        hint: { en: "When a MAC 'flaps' between ports, frames are circling. What protocol prevents loops in switched networks?", zh: "\u5f53MAC\u5728\u7aef\u53e3\u4e4b\u95f4\u201c\u6296\u52a8\u201d\u65f6\uff0c\u5e27\u5728\u5faa\u73af\u3002\u4ec0\u4e48\u534f\u8bae\u9632\u6b62\u4ea4\u6362\u7f51\u7edc\u4e2d\u7684\u73af\u8def\uff1f" },
                        explain: { en: "A switching loop! Without STP (Spanning Tree Protocol), frames endlessly circulate, causing MAC flapping. In Junos, check with 'show spanning-tree bridge' and 'show ethernet-switching table' -- if a MAC keeps moving between ports, you have a loop. Junos supports RSTP and VSTP to prevent this.", zh: "\u4ea4\u6362\u73af\u8def\uff01\u6ca1\u6709STP\uff08\u751f\u6210\u6811\u534f\u8bae\uff09\uff0c\u5e27\u65e0\u9650\u5faa\u73af\uff0c\u5bfc\u81f4MAC\u6296\u52a8\u3002\u5728Junos\u4e2d\uff0c\u7528'show spanning-tree bridge'\u548c'show ethernet-switching table'\u68c0\u67e5\u3002Junos\u652f\u6301RSTP\u548cVSTP\u6765\u9632\u6b62\u73af\u8def\u3002" },
                        xp: 30
                    }
                ],
                junos: {
                    en: "Juniper EX switches are the workhorses of Layer 2. Key Junos L2 commands: 'show ethernet-switching table' (MAC table), 'show arp' (IP-to-MAC), 'show spanning-tree bridge' (loop prevention), 'show vlans' (VLAN config). VLANs in Junos are configured under 'vlans' hierarchy and assigned to interfaces with 'family ethernet-switching'.",
                    zh: "Juniper EX\u4ea4\u6362\u673a\u662f\u7b2c2\u5c42\u7684\u4e3b\u529b\u3002\u5173\u952eJunos L2\u547d\u4ee4\uff1a'show ethernet-switching table'\uff08MAC\u8868\uff09\u3001'show arp'\uff08IP\u5230MAC\uff09\u3001'show spanning-tree bridge'\uff08\u73af\u8def\u9632\u6b62\uff09\u3001'show vlans'\uff08VLAN\u914d\u7f6e\uff09\u3002"
                }
            }
        ]
    },

    // World 2: IPv4 & IPv6
    {
        levels: [
            {
                type: "learn",
                lesson: {
                    en: `<h3>IPv4 & IPv6: Addressing the World</h3>
                        <p>If MAC addresses are your apartment number (local), <strong>IP addresses</strong> are your full mailing address (global). They let devices find each other across the entire internet.</p>
                        <div class="analogy">Think of IPv4 like phone numbers in a small town -- 4 groups of numbers, enough for everyone... until the town becomes a city. IPv6 is like switching to a phone system with enough numbers for every grain of sand on Earth!</div>
                        <p><strong>IPv4:</strong> 32 bits, written as 4 decimal numbers (octets): <strong>192.168.1.100</strong></p>
                        <p>- Max ~4.3 billion addresses (we've run out!)</p>
                        <p>- Uses <strong>subnet masks</strong> to divide networks: 255.255.255.0 (/24) means first 24 bits = network, last 8 bits = host</p>
                        <p><strong>IPv6:</strong> 128 bits, written in hex: <strong>2001:0db8:85a3::8a2e:0370:7334</strong></p>
                        <p>- 340 undecillion addresses (basically unlimited)</p>
                        <p>- Uses <strong>prefix length</strong> instead of subnet mask: /64 is the most common</p>
                        <p>- <strong>::</strong> shorthand means "fill with zeros"</p>
                        <p><strong>Juniper Connection:</strong> In Junos, you configure IPv4 with 'family inet' and IPv6 with 'family inet6'. A single interface can carry both (dual-stack). Use 'show route' for IPv4 routes and 'show route table inet6.0' for IPv6!</p>`,
                    zh: `<h3>IPv4\u548cIPv6\uff1a\u7ed9\u4e16\u754c\u7f16\u5730\u5740</h3>
                        <p>\u5982\u679cMAC\u5730\u5740\u662f\u516c\u5bd3\u53f7\uff08\u672c\u5730\uff09\uff0c<strong>IP\u5730\u5740</strong>\u5c31\u662f\u5b8c\u6574\u90ae\u5bc4\u5730\u5740\uff08\u5168\u7403\uff09\u3002</p>
                        <div class="analogy">\u628aIPv4\u60f3\u8c61\u6210\u5c0f\u9547\u7684\u7535\u8bdd\u53f7\u7801\u2014\u20144\u7ec4\u6570\u5b57\uff0c\u8db3\u591f\u6bcf\u4e2a\u4eba\u7528...\u76f4\u5230\u5c0f\u9547\u53d8\u6210\u57ce\u5e02\u3002IPv6\u5c31\u50cf\u5207\u6362\u5230\u53f7\u7801\u591a\u5230\u8db3\u4ee5\u7ed9\u6bcf\u7c92\u6c99\u5b50\u5206\u914d\u7684\u7535\u8bdd\u7cfb\u7edf\uff01</div>
                        <p><strong>IPv4\uff1a</strong>32\u4f4d\uff0c\u5199\u62104\u4e2a\u5341\u8fdb\u5236\u6570\uff1a<strong>192.168.1.100</strong></p>
                        <p>- \u6700\u591a\u7ea643\u4ebf\u4e2a\u5730\u5740\uff08\u5df2\u7ecf\u7528\u5b8c\uff01\uff09</p>
                        <p>- \u4f7f\u7528<strong>\u5b50\u7f51\u63a9\u7801</strong>\u5212\u5206\u7f51\u7edc\uff1a255.255.255.0\uff08/24\uff09</p>
                        <p><strong>IPv6\uff1a</strong>128\u4f4d\uff0c\u7528\u5341\u516d\u8fdb\u5236\uff1a<strong>2001:0db8:85a3::8a2e:0370:7334</strong></p>
                        <p>- 340\u6da7\u4e2a\u5730\u5740\uff08\u57fa\u672c\u65e0\u9650\uff09</p>
                        <p>- \u4f7f\u7528<strong>\u524d\u7f00\u957f\u5ea6</strong>\u4ee3\u66ff\u5b50\u7f51\u63a9\u7801\uff1a/64\u6700\u5e38\u89c1</p>
                        <p>- <strong>::</strong>\u7b80\u5199\u8868\u793a\u201c\u7528\u96f6\u586b\u5145\u201d</p>
                        <p><strong>Juniper\u5173\u8054\uff1a</strong>\u5728Junos\u4e2d\uff0cIPv4\u7528'family inet'\uff0cIPv6\u7528'family inet6'\u3002\u5355\u4e2a\u63a5\u53e3\u53ef\u4ee5\u540c\u65f6\u627f\u8f7d\u4e24\u8005\uff08\u53cc\u6808\uff09\u3002\u7528'show route'\u67e5\u770bIPv4\u8def\u7531\uff0c'show route table inet6.0'\u67e5\u770bIPv6\uff01</p>`
                },
                questions: [
                    {
                        q: { en: "How many bits is an IPv4 address?", zh: "IPv4\u5730\u5740\u6709\u591a\u5c11\u4f4d\uff1f" },
                        choices: { en: ["16 bits", "32 bits", "64 bits", "128 bits"], zh: ["16\u4f4d", "32\u4f4d", "64\u4f4d", "128\u4f4d"] },
                        correct: 1,
                        hint: { en: "4 octets, each 8 bits. 4 x 8 = ?", zh: "4\u4e2a\u516b\u4f4d\u7ec4\uff0c\u6bcf\u4e2a8\u4f4d\u3002" },
                        explain: { en: "IPv4 = 32 bits. Each octet ranges from 0-255.", zh: "IPv4 = 32\u4f4d\u3002\u6bcf\u4e2a\u516b\u4f4d\u7ec4\u8303\u56f40-255\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "How many bits is an IPv6 address?", zh: "IPv6\u5730\u5740\u6709\u591a\u5c11\u4f4d\uff1f" },
                        choices: { en: ["32 bits", "64 bits", "128 bits", "256 bits"], zh: ["32\u4f4d", "64\u4f4d", "128\u4f4d", "256\u4f4d"] },
                        correct: 2,
                        hint: { en: "Exactly 4 times IPv4.", zh: "\u6070\u597d\u662fIPv4\u76844\u500d\u3002" },
                        explain: { en: "IPv6 = 128 bits. 4x more bits than IPv4, giving us practically unlimited addresses.", zh: "IPv6 = 128\u4f4d\u3002\u6bd4IPv4\u591a4\u500d\uff0c\u5730\u5740\u57fa\u672c\u65e0\u9650\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "In Junos, which 'family' keyword enables IPv6 on an interface?", zh: "\u5728Junos\u4e2d\uff0c\u54ea\u4e2a'family'\u5173\u952e\u5b57\u5728\u63a5\u53e3\u4e0a\u542f\u7528IPv6\uff1f" },
                        choices: { en: ["family inet", "family inet6", "family ipv6", "family ethernet-switching"], zh: ["family inet", "family inet6", "family ipv6", "family ethernet-switching"] },
                        correct: 1,
                        hint: { en: "Junos uses 'inet' for IPv4. What would the IPv6 version be called?", zh: "Junos\u7528'inet'\u8868\u793aIPv4\u3002IPv6\u7248\u672c\u53eb\u4ec0\u4e48\uff1f" },
                        explain: { en: "'family inet6' enables IPv6. In Junos: 'family inet' = IPv4, 'family inet6' = IPv6, 'family ethernet-switching' = Layer 2 switching. You can have all three on the same interface!", zh: "'family inet6'\u542f\u7528IPv6\u3002\u5728Junos\u4e2d\uff1a'family inet' = IPv4\uff0c'family inet6' = IPv6\uff0c'family ethernet-switching' = \u7b2c2\u5c42\u4ea4\u6362\u3002\u540c\u4e00\u63a5\u53e3\u53ef\u4ee5\u540c\u65f6\u6709\u8fd9\u4e09\u4e2a\uff01" },
                        xp: 10
                    }
                ]
            },
            {
                type: "battle",
                questions: [
                    {
                        q: { en: "In 192.168.1.0/24, how many usable host addresses are there?", zh: "\u5728192.168.1.0/24\u4e2d\uff0c\u6709\u591a\u5c11\u53ef\u7528\u4e3b\u673a\u5730\u5740\uff1f" },
                        choices: { en: ["256", "254", "255", "253"], zh: ["256", "254", "255", "253"] },
                        correct: 1,
                        hint: { en: "/24 = 8 host bits = 256 total. Minus network (.0) and broadcast (.255).", zh: "/24 = 8\u4f4d\u4e3b\u673a = \u5171256\u3002\u51cf\u53bb\u7f51\u7edc\u5730\u5740(.0)\u548c\u5e7f\u64ad(.255)\u3002" },
                        explain: { en: "256 - 2 = 254 usable. Network address (.0) and broadcast (.255) are reserved. Hosts can be .1 through .254.", zh: "256 - 2 = 254\u53ef\u7528\u3002\u7f51\u7edc\u5730\u5740(.0)\u548c\u5e7f\u64ad(.255)\u4fdd\u7559\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "Which is a valid IPv6 shorthand for 2001:0db8:0000:0000:0000:0000:0000:0001?", zh: "2001:0db8:0000:0000:0000:0000:0000:0001\u7684\u6709\u6548\u7b80\u5199\uff1f" },
                        choices: { en: ["2001:db8::1", "2001:db8:0:1", "2001::db8::1", "2001:db8:0000::0001"], zh: ["2001:db8::1", "2001:db8:0:1", "2001::db8::1", "2001:db8:0000::0001"] },
                        correct: 0,
                        hint: { en: ":: replaces consecutive zero groups. You can only use :: once.", zh: "::\u66ff\u6362\u8fde\u7eed\u96f6\u7ec4\u3002\u53ea\u80fd\u7528\u4e00\u6b21\u3002" },
                        explain: { en: "2001:db8::1 is correct. Drop leading zeros, :: replaces the six consecutive zero groups. You can only use :: once! This is the same format you'd use in Junos configuration.", zh: "2001:db8::1\u6b63\u786e\u3002\u7701\u7565\u524d\u5bfc\u96f6\uff0c::\u66ff\u6362\u516d\u4e2a\u8fde\u7eed\u96f6\u7ec4\u3002\u53ea\u80fd\u7528\u4e00\u6b21::\uff01\u8fd9\u548c\u4f60\u5728Junos\u914d\u7f6e\u4e2d\u7528\u7684\u683c\u5f0f\u76f8\u540c\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "Which is a private IPv4 address range?", zh: "\u54ea\u4e2a\u662f\u79c1\u6709IPv4\u5730\u5740\u8303\u56f4\uff1f" },
                        choices: { en: ["8.8.8.0/24", "192.168.0.0/16", "200.100.50.0/24", "172.32.0.0/16"], zh: ["8.8.8.0/24", "192.168.0.0/16", "200.100.50.0/24", "172.32.0.0/16"] },
                        correct: 1,
                        hint: { en: "Three private ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.", zh: "\u4e09\u4e2a\u79c1\u6709\u8303\u56f4\uff1a10.0.0.0/8\u300110.16.0.0/12\u548c192.168.0.0/16\u3002" },
                        explain: { en: "192.168.0.0/16 is RFC 1918 private. The three ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. You'll use these constantly when configuring Juniper lab environments!", zh: "192.168.0.0/16\u662fRFC 1918\u79c1\u6709\u5730\u5740\u3002\u914d\u7f6eJuniper\u5b9e\u9a8c\u73af\u5883\u65f6\u4f60\u4f1a\u7ecf\u5e38\u7528\u5230\u8fd9\u4e9b\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "What Junos command configures the IP address 10.0.0.1/24 on interface ge-0/0/0?", zh: "\u54ea\u4e2aJunos\u547d\u4ee4\u5728\u63a5\u53e3ge-0/0/0\u4e0a\u914d\u7f6eIP\u5730\u574010.0.0.1/24\uff1f" },
                        choices: {
                            en: [
                                "set interfaces ge-0/0/0 unit 0 family inet address 10.0.0.1/24",
                                "ip address 10.0.0.1 255.255.255.0",
                                "set interfaces ge-0/0/0 ip-address 10.0.0.1/24",
                                "configure interface ge-0/0/0 inet 10.0.0.1/24"
                            ],
                            zh: [
                                "set interfaces ge-0/0/0 unit 0 family inet address 10.0.0.1/24",
                                "ip address 10.0.0.1 255.255.255.0",
                                "set interfaces ge-0/0/0 ip-address 10.0.0.1/24",
                                "configure interface ge-0/0/0 inet 10.0.0.1/24"
                            ]
                        },
                        correct: 0,
                        hint: { en: "Junos uses 'set interfaces' with 'unit 0' for the logical interface and 'family inet' for IPv4.", zh: "Junos\u7528'set interfaces'\u52a0'unit 0'\u8868\u793a\u903b\u8f91\u63a5\u53e3\uff0c'family inet'\u8868\u793aIPv4\u3002" },
                        explain: { en: "The Junos syntax is hierarchical: interfaces > ge-0/0/0 > unit 0 > family inet > address. The 'unit 0' is the logical interface (like a sub-interface). This structure is unique to Junos and very different from Cisco's 'ip address' command!", zh: "Junos\u8bed\u6cd5\u662f\u5c42\u6b21\u5316\u7684\uff1ainterfaces > ge-0/0/0 > unit 0 > family inet > address\u3002'unit 0'\u662f\u903b\u8f91\u63a5\u53e3\u3002\u8fd9\u79cd\u7ed3\u6784\u662fJunos\u7279\u6709\u7684\uff01" },
                        xp: 15
                    }
                ]
            },
            {
                type: "boss",
                questions: [
                    {
                        q: { en: "BOSS FIGHT! Your company has 10.1.0.0/16. You need 4 equal subnets. What subnet mask?", zh: "BOSS\u6218\uff01\u516c\u53f8\u6709\u7f51\u7edc10.1.0.0/16\u3002\u9700\u89814\u4e2a\u76f8\u7b49\u5b50\u7f51\u3002\u7528\u4ec0\u4e48\u63a9\u7801\uff1f" },
                        choices: { en: ["/17 (255.255.128.0)", "/18 (255.255.192.0)", "/20 (255.255.240.0)", "/24 (255.255.255.0)"], zh: ["/17", "/18", "/20", "/24"] },
                        correct: 1,
                        hint: { en: "4 subnets = borrow 2 bits (2^2 = 4). Starting from /16, add 2.", zh: "4\u4e2a\u5b50\u7f51 = \u501f2\u4f4d\uff082^2=4\uff09\u3002\u4ece/16\u52a02\u3002" },
                        explain: { en: "/16 + 2 bits = /18. Each subnet has 16,382 usable hosts. Subnets: 10.1.0.0/18, 10.1.64.0/18, 10.1.128.0/18, 10.1.192.0/18. In Junos, you'd configure static routes to each: 'set routing-options static route 10.1.64.0/18 next-hop ...'", zh: "/16 + 2\u4f4d = /18\u3002\u6bcf\u4e2a\u5b50\u7f51\u670916,382\u53ef\u7528\u4e3b\u673a\u3002\u5728Junos\u4e2d\uff0c\u4f60\u53ef\u4ee5\u914d\u7f6e\u9759\u6001\u8def\u7531\u5230\u6bcf\u4e2a\u5b50\u7f51\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! On your Juniper MX router, 'show route 10.0.5.100' returns 'no matching route.' What's the most likely fix?", zh: "BOSS\u6218\uff01\u5728Juniper MX\u8def\u7531\u5668\u4e0a\uff0c'show route 10.0.5.100'\u8fd4\u56de'no matching route'\u3002\u6700\u53ef\u80fd\u7684\u4fee\u590d\u662f\uff1f" },
                        choices: {
                            en: [
                                "Add a static route or configure a routing protocol that covers 10.0.5.0/24",
                                "Restart the router",
                                "Change the MAC address of the interface",
                                "Disable the firewall"
                            ],
                            zh: [
                                "\u6dfb\u52a0\u9759\u6001\u8def\u7531\u6216\u914d\u7f6e\u8986\u76d610.0.5.0/24\u7684\u8def\u7531\u534f\u8bae",
                                "\u91cd\u542f\u8def\u7531\u5668",
                                "\u66f4\u6539\u63a5\u53e3\u7684MAC\u5730\u5740",
                                "\u7981\u7528\u9632\u706b\u5899"
                            ]
                        },
                        correct: 0,
                        hint: { en: "'No matching route' means the router doesn't know how to reach that network. It needs a route -- either static or learned from OSPF/BGP.", zh: "'no matching route'\u8868\u793a\u8def\u7531\u5668\u4e0d\u77e5\u9053\u5982\u4f55\u5230\u8fbe\u8be5\u7f51\u7edc\u3002\u9700\u8981\u8def\u7531\u2014\u2014\u9759\u6001\u6216\u4eceOSPF/BGP\u5b66\u4e60\u3002" },
                        explain: { en: "The router needs a route! Fix: 'set routing-options static route 10.0.5.0/24 next-hop 10.0.0.2' or configure OSPF/BGP. In Junos, 'show route' is your best friend for verifying routing -- use it after every change!", zh: "\u8def\u7531\u5668\u9700\u8981\u8def\u7531\uff01\u4fee\u590d\uff1a'set routing-options static route 10.0.5.0/24 next-hop 10.0.0.2'\u6216\u914d\u7f6eOSPF/BGP\u3002\u5728Junos\u4e2d\uff0c'show route'\u662f\u9a8c\u8bc1\u8def\u7531\u7684\u6700\u4f73\u5de5\u5177\uff01" },
                        xp: 30
                    }
                ],
                junos: {
                    en: "Junos routing is configured under 'routing-options' (static) or 'protocols' (OSPF, BGP). Interface IPs go under 'interfaces'. The routing table in Junos is called 'inet.0' for IPv4 and 'inet6.0' for IPv6. Pro tip: 'show route protocol static' filters to just static routes -- very handy for troubleshooting!",
                    zh: "Junos\u8def\u7531\u5728'routing-options'\uff08\u9759\u6001\uff09\u6216'protocols'\uff08OSPF\u3001BGP\uff09\u4e0b\u914d\u7f6e\u3002\u63a5\u53e3IP\u5728'interfaces'\u4e0b\u3002Junos\u8def\u7531\u8868\u53eb'inet.0'\uff08IPv4\uff09\u548c'inet6.0'\uff08IPv6\uff09\u3002\u63d0\u793a\uff1a'show route protocol static'\u8fc7\u6ee4\u53ea\u663e\u793a\u9759\u6001\u8def\u7531\uff01"
                }
            }
        ]
    },

    // World 3: TCP & UDP
    {
        levels: [
            {
                type: "learn",
                lesson: {
                    en: `<h3>TCP & UDP: How Data Gets Delivered</h3>
                        <p>Now that you know about addresses (where to go), <strong>transport protocols</strong> decide HOW your data gets there.</p>
                        <div class="analogy">TCP is like sending a package with tracking and signature required. Every piece is numbered, the receiver confirms each one, and missing pieces get re-sent. UDP is like shouting across a room -- fast, no waiting, but no guarantee anyone heard you.</div>
                        <p><strong>TCP (Transmission Control Protocol):</strong></p>
                        <p>- <strong>Connection-oriented:</strong> 3-way handshake (SYN, SYN-ACK, ACK)</p>
                        <p>- <strong>Reliable:</strong> Acknowledges every segment, retransmits lost data</p>
                        <p>- <strong>Ordered:</strong> Sequence numbers ensure correct order</p>
                        <p>- Used for: web (HTTP), email, file transfers, SSH</p>
                        <p><strong>UDP (User Datagram Protocol):</strong></p>
                        <p>- <strong>Connectionless:</strong> Just send, no handshake</p>
                        <p>- <strong>Unreliable:</strong> No acknowledgments, no retransmission</p>
                        <p>- <strong>Fast:</strong> Less overhead = lower latency</p>
                        <p>- Used for: DNS queries, video streaming, VoIP, gaming</p>
                        <p>Both use <strong>port numbers</strong> (0-65535). HTTP=80, HTTPS=443, DNS=53, SSH=22.</p>
                        <p><strong>Juniper Connection:</strong> Junos firewall filters match on protocol and port: 'from protocol tcp destination-port 443' matches HTTPS traffic. Use 'show security flow session' on SRX firewalls to see active TCP/UDP sessions in real time!</p>`,
                    zh: `<h3>TCP\u548cUDP\uff1a\u6570\u636e\u5982\u4f55\u4f20\u9012</h3>
                        <p>\u73b0\u5728\u4f60\u77e5\u9053\u4e86\u5730\u5740\uff0c<strong>\u4f20\u8f93\u534f\u8bae</strong>\u51b3\u5b9a\u6570\u636e\u5982\u4f55\u5230\u8fbe\u3002</p>
                        <div class="analogy">TCP\u50cf\u6709\u8ddf\u8e2a\u53f7\u548c\u7b7e\u540d\u7684\u5305\u88f9\u3002UDP\u50cf\u5728\u623f\u95f4\u91cc\u5927\u58f0\u558a\u2014\u2014\u5feb\u901f\u4f46\u4e0d\u4fdd\u8bc1\u3002</div>
                        <p><strong>TCP\uff1a</strong>\u9762\u5411\u8fde\u63a5\uff0c\u4e09\u6b21\u63e1\u624b\uff0c\u53ef\u9760\uff0c\u6709\u5e8f</p>
                        <p>- \u7528\u4e8e\uff1aHTTP\u3001\u90ae\u4ef6\u3001\u6587\u4ef6\u4f20\u8f93\u3001SSH</p>
                        <p><strong>UDP\uff1a</strong>\u65e0\u8fde\u63a5\uff0c\u5feb\u901f\uff0c\u4e0d\u53ef\u9760</p>
                        <p>- \u7528\u4e8e\uff1aDNS\u3001\u89c6\u9891\u6d41\u3001VoIP\u3001\u6e38\u620f</p>
                        <p>\u4e24\u8005\u90fd\u7528<strong>\u7aef\u53e3\u53f7</strong>\uff080-65535\uff09\u3002HTTP=80, HTTPS=443, DNS=53, SSH=22\u3002</p>
                        <p><strong>Juniper\u5173\u8054\uff1a</strong>Junos\u9632\u706b\u5899\u8fc7\u6ee4\u5668\u5339\u914d\u534f\u8bae\u548c\u7aef\u53e3\uff1a'from protocol tcp destination-port 443'\u5339\u914dHTTPS\u3002\u5728SRX\u9632\u706b\u5899\u4e0a\u7528'show security flow session'\u5b9e\u65f6\u67e5\u770bTCP/UDP\u4f1a\u8bdd\uff01</p>`
                },
                questions: [
                    {
                        q: { en: "What are the 3 steps of the TCP handshake?", zh: "TCP\u4e09\u6b21\u63e1\u624b\u7684\u4e09\u6b65\uff1f" },
                        choices: { en: ["SYN, SYN-ACK, ACK", "ACK, SYN, FIN", "HELLO, OK, START", "CONNECT, ACCEPT, BEGIN"], zh: ["SYN, SYN-ACK, ACK", "ACK, SYN, FIN", "HELLO, OK, START", "CONNECT, ACCEPT, BEGIN"] },
                        correct: 0,
                        hint: { en: "SYN = synchronize. The response combines SYN + ACK.", zh: "SYN = \u540c\u6b65\u3002\u54cd\u5e94\u7ed3\u5408SYN + ACK\u3002" },
                        explain: { en: "SYN > SYN-ACK > ACK. This establishes a reliable connection before data flows. On Junos SRX firewalls, you can see these handshakes in 'show security flow session' output.", zh: "SYN > SYN-ACK > ACK\u3002\u5728\u6570\u636e\u6d41\u52a8\u524d\u5efa\u7acb\u53ef\u9760\u8fde\u63a5\u3002\u5728Junos SRX\u4e0a\uff0c\u4f60\u53ef\u4ee5\u5728'show security flow session'\u4e2d\u770b\u5230\u8fd9\u4e9b\u63e1\u624b\u3002" },
                        xp: 10
                    },
                    {
                        q: { en: "Which protocol would you choose for a live video call?", zh: "\u5b9e\u65f6\u89c6\u9891\u901a\u8bdd\u9009\u54ea\u4e2a\u534f\u8bae\uff1f" },
                        choices: { en: ["TCP", "UDP", "Both equally", "Neither"], zh: ["TCP", "UDP", "\u4e24\u8005\u76f8\u540c", "\u90fd\u4e0d\u662f"] },
                        correct: 1,
                        hint: { en: "In a live call, a slight glitch is better than freezing while waiting for retransmission.", zh: "\u5b9e\u65f6\u901a\u8bdd\u4e2d\uff0c\u8f7b\u5fae\u5361\u987f\u6bd4\u7b49\u5f85\u91cd\u4f20\u7684\u51bb\u7ed3\u66f4\u597d\u3002" },
                        explain: { en: "UDP! Speed matters more than perfection for live video. A dropped frame beats freezing for retransmission.", zh: "UDP\uff01\u5b9e\u65f6\u89c6\u9891\u4e2d\u901f\u5ea6\u6bd4\u5b8c\u7f8e\u66f4\u91cd\u8981\u3002" },
                        xp: 10
                    }
                ]
            },
            {
                type: "battle",
                questions: [
                    {
                        q: { en: "What port does HTTPS use by default?", zh: "HTTPS\u9ed8\u8ba4\u7aef\u53e3\uff1f" },
                        choices: { en: ["80", "443", "22", "53"], zh: ["80", "443", "22", "53"] },
                        correct: 1,
                        hint: { en: "HTTP = 80. The secure version uses a different well-known port.", zh: "HTTP = 80\u3002\u5b89\u5168\u7248\u672c\u7528\u53e6\u4e00\u4e2a\u77e5\u540d\u7aef\u53e3\u3002" },
                        explain: { en: "HTTPS = 443. Common ports: HTTP=80, SSH=22, DNS=53, FTP=21, Telnet=23. In Junos, you'll use these in firewall filter terms like 'from destination-port 443'.", zh: "HTTPS = 443\u3002\u5e38\u89c1\u7aef\u53e3\uff1aHTTP=80, SSH=22, DNS=53\u3002\u5728Junos\u4e2d\uff0c\u4f60\u4f1a\u5728\u9632\u706b\u5899\u8fc7\u6ee4\u5668\u4e2d\u7528\u5230\u8fd9\u4e9b\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "What does TCP do if a segment is lost?", zh: "TCP\u4e22\u5931\u6bb5\u65f6\u600e\u4e48\u505a\uff1f" },
                        choices: {
                            en: ["Ignores it", "Retransmits the lost segment", "Closes the connection", "Asks the user to resend"],
                            zh: ["\u5ffd\u7565", "\u91cd\u4f20\u4e22\u5931\u7684\u6bb5", "\u5173\u95ed\u8fde\u63a5", "\u8981\u6c42\u7528\u6237\u91cd\u53d1"]
                        },
                        correct: 1,
                        hint: { en: "TCP is reliable. Like a tracked package -- if it wasn't delivered, send again.", zh: "TCP\u662f\u53ef\u9760\u7684\u3002\u50cf\u6709\u8ddf\u8e2a\u7684\u5305\u88f9\u2014\u2014\u672a\u9001\u8fbe\u5c31\u518d\u53d1\u3002" },
                        explain: { en: "TCP retransmits! If an ACK isn't received within a timeout, TCP resends. This is what makes TCP reliable.", zh: "TCP\u4f1a\u91cd\u4f20\uff01\u8d85\u65f6\u672a\u6536\u5230ACK\u5c31\u91cd\u53d1\u3002\u8fd9\u5c31\u662fTCP\u53ef\u9760\u7684\u539f\u56e0\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "DNS typically uses which transport protocol?", zh: "DNS\u901a\u5e38\u7528\u54ea\u4e2a\u4f20\u8f93\u534f\u8bae\uff1f" },
                        choices: {
                            en: ["TCP only", "UDP only", "UDP for queries, TCP for zone transfers", "Neither"],
                            zh: ["\u4ec5TCP", "\u4ec5UDP", "\u67e5\u8be2\u7528UDP\uff0c\u533a\u57df\u4f20\u8f93\u7528TCP", "\u90fd\u4e0d\u662f"]
                        },
                        correct: 2,
                        hint: { en: "Quick lookups need speed (UDP). Bulk transfers between DNS servers need reliability (TCP).", zh: "\u5feb\u901f\u67e5\u8be2\u9700\u8981\u901f\u5ea6(UDP)\u3002DNS\u670d\u52a1\u5668\u95f4\u7684\u6279\u91cf\u4f20\u8f93\u9700\u8981\u53ef\u9760\u6027(TCP)\u3002" },
                        explain: { en: "UDP/53 for queries, TCP/53 for zone transfers. On a Junos SRX, you'd allow both: 'from protocol udp destination-port 53' AND 'from protocol tcp destination-port 53'.", zh: "\u67e5\u8be2\u7528UDP/53\uff0c\u533a\u57df\u4f20\u8f93\u7528TCP/53\u3002\u5728Junos SRX\u4e0a\uff0c\u4e24\u8005\u90fd\u8981\u5141\u8bb8\u3002" },
                        xp: 15
                    },
                    {
                        q: { en: "On a Junos SRX firewall, which command shows active TCP and UDP sessions passing through the device?", zh: "\u5728Junos SRX\u9632\u706b\u5899\u4e0a\uff0c\u54ea\u4e2a\u547d\u4ee4\u663e\u793a\u901a\u8fc7\u8bbe\u5907\u7684\u6d3b\u52a8TCP\u548cUDP\u4f1a\u8bdd\uff1f" },
                        choices: {
                            en: ["show firewall log", "show security flow session", "show route", "show system connections"],
                            zh: ["show firewall log", "show security flow session", "show route", "show system connections"]
                        },
                        correct: 1,
                        hint: { en: "The SRX is a security device. Sessions flow through it. Think 'security' + 'flow' + 'session'.", zh: "SRX\u662f\u5b89\u5168\u8bbe\u5907\u3002\u4f1a\u8bdd\u6d41\u8fc7\u5b83\u3002\u60f3\u60f3'security' + 'flow' + 'session'\u3002" },
                        explain: { en: "'show security flow session' shows every active session -- source/dest IP, ports, protocol (TCP/UDP), bytes transferred, and session timeout. It's one of the most important troubleshooting commands on an SRX!", zh: "'show security flow session'\u663e\u793a\u6bcf\u4e2a\u6d3b\u52a8\u4f1a\u8bdd\u2014\u2014\u6e90/\u76eeIP\u3001\u7aef\u53e3\u3001\u534f\u8bae\u3001\u5b57\u8282\u6570\u548c\u8d85\u65f6\u3002\u8fd9\u662fSRX\u4e0a\u6700\u91cd\u8981\u7684\u6545\u969c\u6392\u9664\u547d\u4ee4\u4e4b\u4e00\uff01" },
                        xp: 15
                    }
                ]
            },
            {
                type: "boss",
                questions: [
                    {
                        q: { en: "BOSS FIGHT! File downloads from a server keep corrupting. Video calls work fine. Web pages load but slowly. What's the likely issue?", zh: "BOSS\u6218\uff01\u6587\u4ef6\u4e0b\u8f7d\u603b\u635f\u574f\u3002\u89c6\u9891\u6b63\u5e38\u3002\u7f51\u9875\u52a0\u8f7d\u6162\u3002\u4ec0\u4e48\u95ee\u9898\uff1f" },
                        choices: {
                            en: ["DNS is broken", "Packet loss -- TCP retransmissions slow things down, some data still corrupts", "Server hard drive failing", "UDP not working"],
                            zh: ["DNS\u574f\u4e86", "\u4e22\u5305\u2014\u2014TCP\u91cd\u4f20\u51cf\u6162\u901f\u5ea6\uff0c\u6570\u636e\u4ecd\u635f\u574f", "\u670d\u52a1\u5668\u786c\u76d8\u6545\u969c", "UDP\u4e0d\u5de5\u4f5c"]
                        },
                        correct: 1,
                        hint: { en: "Video (UDP) works fine -- basic connectivity is OK. Web (TCP) is slow. Downloads (TCP) corrupt. What causes this pattern?", zh: "\u89c6\u9891(UDP)\u6b63\u5e38\u2014\u2014\u8fde\u63a5\u6ca1\u95ee\u9898\u3002\u7f51\u9875(TCP)\u6162\u3002\u4e0b\u8f7d(TCP)\u635f\u574f\u3002\u4ec0\u4e48\u5bfc\u81f4\u8fd9\u79cd\u6a21\u5f0f\uff1f" },
                        explain: { en: "Packet loss! TCP retransmissions explain slow pages. Severe loss can overwhelm TCP's error correction. Video (UDP) tolerates loss -- just brief glitches. On Junos, 'show interfaces extensive' shows input/output errors and drops to confirm this.", zh: "\u4e22\u5305\uff01TCP\u91cd\u4f20\u89e3\u91ca\u7f51\u9875\u6162\u3002\u4e25\u91cd\u4e22\u5305\u538b\u5028TCP\u9519\u8bef\u7ea0\u6b63\u3002\u5728Junos\u4e0a\uff0c'show interfaces extensive'\u663e\u793a\u8f93\u5165/\u8f93\u51fa\u9519\u8bef\u548c\u4e22\u5305\u6765\u786e\u8ba4\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! An SSH session to your Juniper router freezes for 2 seconds then resumes. What happened at the transport layer?", zh: "BOSS\u6218\uff01\u5230Juniper\u8def\u7531\u5668\u7684SSH\u4f1a\u8bdd\u51bb\u7ed32\u79d2\u7136\u540e\u6062\u590d\u3002\u4f20\u8f93\u5c42\u53d1\u751f\u4e86\u4ec0\u4e48\uff1f" },
                        choices: {
                            en: ["TCP detected lost packets, retransmitted, session resumed", "UDP switched to TCP", "SSH key expired and renegotiated", "Session timed out, new connection established"],
                            zh: ["TCP\u68c0\u6d4b\u5230\u4e22\u5305\u5e76\u91cd\u4f20\uff0c\u4f1a\u8bdd\u6062\u590d", "UDP\u5207\u6362\u5230TCP", "SSH\u5bc6\u94a5\u8fc7\u671f\u5e76\u91cd\u65b0\u534f\u5546", "\u4f1a\u8bdd\u8d85\u65f6\uff0c\u65b0\u8fde\u63a5\u5efa\u7acb"]
                        },
                        correct: 0,
                        hint: { en: "SSH uses TCP. When TCP detects loss, it retransmits -- the app just sees a pause.", zh: "SSH\u7528TCP\u3002TCP\u68c0\u6d4b\u5230\u4e22\u5305\u65f6\u91cd\u4f20\u2014\u2014\u5e94\u7528\u53ea\u770b\u5230\u6682\u505c\u3002" },
                        explain: { en: "TCP retransmission! SSH runs over TCP, so lost packets cause a freeze while TCP retransmits. This is very common when managing Juniper devices over WAN links. In Junos, 'monitor traffic' can capture and reveal retransmissions if you need to diagnose it.", zh: "TCP\u91cd\u4f20\uff01SSH\u8fd0\u884c\u5728TCP\u4e0a\uff0c\u4e22\u5305\u5bfc\u81f4\u91cd\u4f20\u65f6\u51bb\u7ed3\u3002\u8fd9\u5728\u901a\u8fc7WAN\u7ba1\u7406Juniper\u8bbe\u5907\u65f6\u5f88\u5e38\u89c1\u3002\u5728Junos\u4e2d\uff0c'monitor traffic'\u53ef\u4ee5\u6355\u83b7\u5e76\u663e\u793a\u91cd\u4f20\u3002" },
                        xp: 25
                    },
                    {
                        q: { en: "FINAL BOSS! You need to write a Junos firewall filter that allows SSH (TCP/22) and DNS (UDP/53) but blocks everything else. Which approach is correct?", zh: "\u6700\u7ec8BOSS\uff01\u4f60\u9700\u8981\u5199\u4e00\u4e2aJunos\u9632\u706b\u5899\u8fc7\u6ee4\u5668\u5141\u8bb8SSH(TCP/22)\u548cDNS(UDP/53)\u4f46\u963b\u6b62\u5176\u4ed6\u6240\u6709\u3002\u54ea\u79cd\u65b9\u6cd5\u6b63\u786e\uff1f" },
                        choices: {
                            en: [
                                "Term 1: match TCP port 22, accept. Term 2: match UDP port 53, accept. Term 3: default reject.",
                                "Single term: match TCP+UDP ports 22 and 53, accept.",
                                "Term 1: reject all. Term 2: accept SSH. Term 3: accept DNS.",
                                "Just block port 80 and everything else will work."
                            ],
                            zh: [
                                "\u6761\u6b3e1: \u5339\u914dTCP\u7aef\u53e322\uff0c\u63a5\u53d7\u3002\u6761\u6b3e2: \u5339\u914dUDP\u7aef\u53e353\uff0c\u63a5\u53d7\u3002\u6761\u6b3e3: \u9ed8\u8ba4\u62d2\u7edd",
                                "\u5355\u4e2a\u6761\u6b3e: \u5339\u914dTCP+UDP\u7aef\u53e322\u548c53\uff0c\u63a5\u53d7",
                                "\u6761\u6b3e1: \u62d2\u7edd\u6240\u6709\u3002\u6761\u6b3e2: \u63a5\u53d7SSH\u3002\u6761\u6b3e3: \u63a5\u53d7DNS",
                                "\u53ea\u5c01\u953880\u7aef\u53e3\u5c31\u884c"
                            ]
                        },
                        correct: 0,
                        hint: { en: "Junos firewall filters process terms in ORDER -- first match wins. You need separate terms for different protocols, and a default deny at the end.", zh: "Junos\u9632\u706b\u5899\u8fc7\u6ee4\u5668\u6309\u987a\u5e8f\u5904\u7406\u6761\u6b3e\u2014\u2014\u7b2c\u4e00\u4e2a\u5339\u914d\u751f\u6548\u3002\u4e0d\u540c\u534f\u8bae\u9700\u8981\u5355\u72ec\u6761\u6b3e\uff0c\u6700\u540e\u9ed8\u8ba4\u62d2\u7edd\u3002" },
                        explain: { en: "Junos processes filter terms top-down, first match wins. Separate terms for SSH (TCP/22) and DNS (UDP/53), then a catch-all reject. If you put reject first (option 3), nothing would ever be allowed! This is fundamental Junos firewall logic.", zh: "Junos\u81ea\u4e0a\u800c\u4e0b\u5904\u7406\u8fc7\u6ee4\u6761\u6b3e\uff0c\u7b2c\u4e00\u4e2a\u5339\u914d\u751f\u6548\u3002SSH(TCP/22)\u548cDNS(UDP/53)\u5206\u522b\u5efa\u6761\u6b3e\uff0c\u7136\u540e\u9ed8\u8ba4\u62d2\u7edd\u3002\u5982\u679c\u5148\u653e\u62d2\u7edd\uff08\u9009\u98793\uff09\uff0c\u4ec0\u4e48\u90fd\u4e0d\u4f1a\u88ab\u5141\u8bb8\uff01\u8fd9\u662fJunos\u9632\u706b\u5899\u7684\u57fa\u672c\u903b\u8f91\u3002" },
                        xp: 30
                    }
                ],
                junos: {
                    en: "On Junos, firewall filters ('set firewall filter ...') are your main tool for controlling TCP/UDP traffic. Key concepts: terms are evaluated in order (first match wins), each term has 'from' (match conditions) and 'then' (actions). On SRX security devices, security policies work similarly but are zone-based. Understanding TCP vs UDP helps you write precise, effective filters!",
                    zh: "\u5728Junos\u4e0a\uff0c\u9632\u706b\u5899\u8fc7\u6ee4\u5668('set firewall filter ...')\u662f\u63a7\u5236TCP/UDP\u6d41\u91cf\u7684\u4e3b\u8981\u5de5\u5177\u3002\u5173\u952e\u6982\u5ff5\uff1a\u6761\u6b3e\u6309\u987a\u5e8f\u8bc4\u4f30\uff08\u7b2c\u4e00\u4e2a\u5339\u914d\u751f\u6548\uff09\uff0c\u6bcf\u4e2a\u6761\u6b3e\u6709'from'\uff08\u5339\u914d\u6761\u4ef6\uff09\u548c'then'\uff08\u52a8\u4f5c\uff09\u3002\u7406\u89e3TCP\u548cUDP\u5e2e\u52a9\u4f60\u7f16\u5199\u7cbe\u786e\u7684\u8fc7\u6ee4\u5668\uff01"
                }
            }
        ]
    },

    // World 4: Junos OS Fundamentals
    {
        levels: [
            {
                type: "learn",
                lesson: {
                    en: `<h3>Junos OS: The Juniper Way</h3>
                        <p>Congratulations -- you've mastered networking fundamentals! Now let's put it all together with <strong>Juniper Junos OS</strong>, the operating system that runs on Juniper routers, switches, and firewalls.</p>
                        <div class="analogy">If networking concepts are the rules of the road, Junos OS is the car you drive. It has a specific dashboard (CLI), its own gear system (commit model), and a particular way of handling turns (hierarchical configuration).</div>
                        <p><strong>Key Junos Concepts:</strong></p>
                        <p>- <strong>One OS, many platforms:</strong> Same Junos runs on MX routers, EX switches, SRX firewalls, QFX data center switches</p>
                        <p>- <strong>Candidate + Active config:</strong> You edit a "candidate" configuration, then <strong>commit</strong> to make it active. This prevents half-finished changes from breaking things!</p>
                        <p>- <strong>Hierarchical CLI:</strong> Configuration is a tree structure, not flat commands. 'set interfaces ge-0/0/0 unit 0 family inet address 10.0.0.1/24'</p>
                        <p>- <strong>CLI Modes:</strong> Operational mode (show commands, monitoring) vs Configuration mode (making changes)</p>
                        <p>- <strong>commit confirmed:</strong> Auto-rollback if you don't confirm within 10 minutes -- a safety net for remote changes!</p>
                        <p>- <strong>Interface naming:</strong> ge-0/0/0 = Gigabit Ethernet, slot 0, PIC 0, port 0. xe- = 10G, et- = 40G/100G</p>`,
                    zh: `<h3>Junos OS\uff1aJuniper\u4e4b\u9053</h3>
                        <p>\u606d\u559c\u2014\u2014\u4f60\u5df2\u7ecf\u638c\u63e1\u4e86\u7f51\u7edc\u57fa\u7840\uff01\u73b0\u5728\u8ba9\u6211\u4eec\u7528<strong>Juniper Junos OS</strong>\u628a\u4e00\u5207\u4e32\u8054\u8d77\u6765\uff0c\u8fd9\u662f\u8fd0\u884c\u5728Juniper\u8def\u7531\u5668\u3001\u4ea4\u6362\u673a\u548c\u9632\u706b\u5899\u4e0a\u7684\u64cd\u4f5c\u7cfb\u7edf\u3002</p>
                        <div class="analogy">\u5982\u679c\u7f51\u7edc\u6982\u5ff5\u662f\u4ea4\u901a\u89c4\u5219\uff0cJunos OS\u5c31\u662f\u4f60\u5f00\u7684\u8f66\u3002\u5b83\u6709\u7279\u5b9a\u7684\u4eea\u8868\u76d8\uff08CLI\uff09\u3001\u81ea\u5df1\u7684\u6321\u4f4d\u7cfb\u7edf\uff08\u63d0\u4ea4\u6a21\u578b\uff09\u548c\u7279\u6b8a\u7684\u8f6c\u5f2f\u65b9\u5f0f\uff08\u5c42\u6b21\u5316\u914d\u7f6e\uff09\u3002</div>
                        <p><strong>\u5173\u952eJunos\u6982\u5ff5\uff1a</strong></p>
                        <p>- <strong>\u4e00\u4e2aOS\uff0c\u591a\u4e2a\u5e73\u53f0\uff1a</strong>\u540c\u4e00\u4e2aJunos\u8fd0\u884c\u5728MX\u8def\u7531\u5668\u3001EX\u4ea4\u6362\u673a\u3001SRX\u9632\u706b\u5899\u3001QFX\u6570\u636e\u4e2d\u5fc3\u4ea4\u6362\u673a\u4e0a</p>
                        <p>- <strong>\u5019\u9009+\u6d3b\u52a8\u914d\u7f6e\uff1a</strong>\u4f60\u7f16\u8f91\u201c\u5019\u9009\u201d\u914d\u7f6e\uff0c\u7136\u540e<strong>commit</strong>\u4f7f\u5176\u751f\u6548\u3002\u9632\u6b62\u672a\u5b8c\u6210\u7684\u66f4\u6539\u7834\u574f\u4e8b\u60c5\uff01</p>
                        <p>- <strong>\u5c42\u6b21\u5316CLI\uff1a</strong>\u914d\u7f6e\u662f\u6811\u7ed3\u6784\uff0c\u4e0d\u662f\u5e73\u9762\u547d\u4ee4</p>
                        <p>- <strong>CLI\u6a21\u5f0f\uff1a</strong>\u64cd\u4f5c\u6a21\u5f0f\uff08show\u547d\u4ee4\uff09vs \u914d\u7f6e\u6a21\u5f0f\uff08\u505a\u66f4\u6539\uff09</p>
                        <p>- <strong>commit confirmed\uff1a</strong>10\u5206\u949f\u5185\u4e0d\u786e\u8ba4\u5c31\u81ea\u52a8\u56de\u6eda\u2014\u2014\u8fdc\u7a0b\u66f4\u6539\u7684\u5b89\u5168\u7f51\uff01</p>
                        <p>- <strong>\u63a5\u53e3\u547d\u540d\uff1a</strong>ge-0/0/0 = \u5343\u5146\u4ee5\u592a\u7f51\uff0c\u69fd\u4f4d0\uff0cPIC 0\uff0c\u7aef\u53e30\u3002xe- = 10G\uff0cet- = 40G/100G</p>`
                },
                questions: [
                    {
                        q: { en: "What makes Junos' commit model special compared to other network OS?", zh: "\u4e0e\u5176\u4ed6\u7f51\u7edcOS\u76f8\u6bd4\uff0cJunos\u7684commit\u6a21\u578b\u6709\u4ec0\u4e48\u7279\u522b\u4e4b\u5904\uff1f" },
                        choices: {
                            en: [
                                "Changes are staged in a candidate config and only applied when you 'commit'",
                                "Changes take effect immediately as you type each command",
                                "You must reboot after every change",
                                "Changes are automatically saved every 5 minutes"
                            ],
                            zh: [
                                "\u66f4\u6539\u5728\u5019\u9009\u914d\u7f6e\u4e2d\u6682\u5b58\uff0c\u53ea\u6709'commit'\u65f6\u624d\u751f\u6548",
                                "\u8f93\u5165\u6bcf\u4e2a\u547d\u4ee4\u65f6\u7acb\u5373\u751f\u6548",
                                "\u6bcf\u6b21\u66f4\u6539\u540e\u5fc5\u987b\u91cd\u542f",
                                "\u6bcf5\u5206\u949f\u81ea\u52a8\u4fdd\u5b58"
                            ]
                        },
                        correct: 0,
                        hint: { en: "Think of it like a document editor: you make edits, review them, THEN hit save.", zh: "\u60f3\u8c61\u6210\u6587\u6863\u7f16\u8f91\u5668\uff1a\u7f16\u8f91\u3001\u5ba1\u67e5\uff0c\u7136\u540e\u70b9\u4fdd\u5b58\u3002" },
                        explain: { en: "Junos uses a candidate configuration model. You make all your changes, review them with 'show | compare', then 'commit' to apply them atomically. If there's an error, nothing changes! This prevents partial configurations that could break your network.", zh: "Junos\u4f7f\u7528\u5019\u9009\u914d\u7f6e\u6a21\u578b\u3002\u505a\u6240\u6709\u66f4\u6539\uff0c\u7528'show | compare'\u5ba1\u67e5\uff0c\u7136\u540e'commit'\u539f\u5b50\u5316\u5e94\u7528\u3002\u6709\u9519\u8bef\u5c31\u4ec0\u4e48\u90fd\u4e0d\u6539\uff01" },
                        xp: 10
                    },
                    {
                        q: { en: "What command enters configuration mode in Junos?", zh: "\u4ec0\u4e48\u547d\u4ee4\u8fdb\u5165Junos\u914d\u7f6e\u6a21\u5f0f\uff1f" },
                        choices: { en: ["configure terminal", "configure", "edit", "conf t"], zh: ["configure terminal", "configure", "edit", "conf t"] },
                        correct: 1,
                        hint: { en: "It's simpler than you think. Just one word.", zh: "\u6bd4\u4f60\u60f3\u7684\u7b80\u5355\u3002\u5c31\u4e00\u4e2a\u8bcd\u3002" },
                        explain: { en: "Just 'configure' (or 'edit' to jump into a specific hierarchy). The prompt changes from '>' to '#'. 'configure terminal' and 'conf t' are Cisco commands -- don't mix them up!", zh: "\u5c31\u662f'configure'\uff08\u6216'edit'\u8df3\u5165\u7279\u5b9a\u5c42\u6b21\uff09\u3002\u63d0\u793a\u7b26\u4ece'>'\u53d8\u4e3a'#'\u3002'configure terminal'\u548c'conf t'\u662fCisco\u547d\u4ee4\u2014\u2014\u522b\u6df7\u6dc6\uff01" },
                        xp: 10
                    },
                    {
                        q: { en: "In Junos interface naming, what does 'ge-0/0/0' mean?", zh: "\u5728Junos\u63a5\u53e3\u547d\u540d\u4e2d\uff0c'ge-0/0/0'\u662f\u4ec0\u4e48\u610f\u601d\uff1f" },
                        choices: {
                            en: ["Gigabit Ethernet, slot 0, PIC 0, port 0", "Generic Ethernet, group 0, port 0, subport 0", "Gigabit Ethernet, VLAN 0, trunk 0, port 0", "Global Ethernet port 0"],
                            zh: ["\u5343\u5146\u4ee5\u592a\u7f51\uff0c\u69fd\u4f4d0\uff0cPIC 0\uff0c\u7aef\u53e30", "\u901a\u7528\u4ee5\u592a\u7f51\uff0c\u7ec40\uff0c\u7aef\u53e30\uff0c\u5b50\u7aef\u53e30", "\u5343\u5146\u4ee5\u592a\u7f51\uff0cVLAN 0\uff0c\u4e2d\u7ee70\uff0c\u7aef\u53e30", "\u5168\u5c40\u4ee5\u592a\u7f51\u7aef\u53e30"]
                        },
                        correct: 0,
                        hint: { en: "ge = Gigabit Ethernet. The three numbers are FPC slot / PIC slot / Port number.", zh: "ge = \u5343\u5146\u4ee5\u592a\u7f51\u3002\u4e09\u4e2a\u6570\u5b57\u662fFPC\u69fd\u4f4d / PIC\u69fd\u4f4d / \u7aef\u53e3\u53f7\u3002" },
                        explain: { en: "ge = Gigabit Ethernet (1G). The format is type-FPC/PIC/Port. Other types: xe- (10G), et- (40G/100G), ae- (aggregated/LAG). FPC = Flexible PIC Concentrator (line card), PIC = Physical Interface Card.", zh: "ge = \u5343\u5146\u4ee5\u592a\u7f51(1G)\u3002\u683c\u5f0f\u662f\u7c7b\u578b-FPC/PIC/\u7aef\u53e3\u3002\u5176\u4ed6\u7c7b\u578b\uff1axe-(10G), et-(40G/100G), ae-(\u805a\u5408/LAG)\u3002" },
                        xp: 10
                    }
                ]
            },
            {
                type: "battle",
                questions: [
                    {
                        q: { en: "What does 'commit confirmed 5' do in Junos?", zh: "Junos\u4e2d'commit confirmed 5'\u505a\u4ec0\u4e48\uff1f" },
                        choices: {
                            en: [
                                "Applies changes and auto-rolls back in 5 minutes if you don't type 'commit' again",
                                "Commits and asks 5 users to confirm",
                                "Saves 5 backup copies of the config",
                                "Waits 5 seconds before applying changes"
                            ],
                            zh: [
                                "\u5e94\u7528\u66f4\u6539\uff0c5\u5206\u949f\u5185\u4e0d\u518d\u6b21'commit'\u5c31\u81ea\u52a8\u56de\u6eda",
                                "\u63d0\u4ea4\u5e76\u8981\u6c425\u4e2a\u7528\u6237\u786e\u8ba4",
                                "\u4fdd\u5b585\u4e2a\u914d\u7f6e\u5907\u4efd",
                                "\u7b49\u5f855\u79d2\u540e\u5e94\u7528\u66f4\u6539"
                            ]
                        },
                        correct: 0,
                        hint: { en: "This is a safety feature for remote management. If your change locks you out, what should happen?", zh: "\u8fd9\u662f\u8fdc\u7a0b\u7ba1\u7406\u7684\u5b89\u5168\u529f\u80fd\u3002\u5982\u679c\u4f60\u7684\u66f4\u6539\u628a\u4f60\u9501\u5728\u5916\u9762\uff0c\u5e94\u8be5\u53d1\u751f\u4ec0\u4e48\uff1f" },
                        explain: { en: "'commit confirmed 5' is a lifesaver! It applies your changes but starts a 5-minute timer. If you don't type 'commit' again to confirm, it automatically rolls back. Essential when making remote changes that might break your SSH access!", zh: "'commit confirmed 5'\u662f\u6551\u547d\u7a3b\u8349\uff01\u5e94\u7528\u66f4\u6539\u4f46\u542f\u52a85\u5206\u949f\u8ba1\u65f6\u5668\u3002\u4e0d\u518d\u6b21'commit'\u786e\u8ba4\u5c31\u81ea\u52a8\u56de\u6eda\u3002\u505a\u53ef\u80fd\u65ad\u5f00SSH\u7684\u8fdc\u7a0b\u66f4\u6539\u65f6\u5fc5\u4e0d\u53ef\u5c11\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "What command shows the difference between your candidate config and the active config?", zh: "\u4ec0\u4e48\u547d\u4ee4\u663e\u793a\u5019\u9009\u914d\u7f6e\u548c\u6d3b\u52a8\u914d\u7f6e\u7684\u5dee\u5f02\uff1f" },
                        choices: { en: ["show diff", "show | compare", "compare running", "diff config"], zh: ["show diff", "show | compare", "compare running", "diff config"] },
                        correct: 1,
                        hint: { en: "In Junos, the pipe '|' is used for output filtering. The keyword is 'compare'.", zh: "\u5728Junos\u4e2d\uff0c\u7ba1\u9053'|'\u7528\u4e8e\u8f93\u51fa\u8fc7\u6ee4\u3002\u5173\u952e\u8bcd\u662f'compare'\u3002" },
                        explain: { en: "'show | compare' shows a diff of your pending changes. Lines with '+' are additions, '-' are deletions. ALWAYS run this before committing -- it's your pre-flight checklist!", zh: "'show | compare'\u663e\u793a\u5f85\u5904\u7406\u66f4\u6539\u7684diff\u3002'+'\u662f\u6dfb\u52a0\uff0c'-'\u662f\u5220\u9664\u3002\u63d0\u4ea4\u524d\u59cb\u7ec8\u8fd0\u884c\u8fd9\u4e2a\u2014\u2014\u8fd9\u662f\u4f60\u7684\u98de\u884c\u524d\u68c0\u67e5\u6e05\u5355\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "How do you roll back to the previous configuration in Junos?", zh: "\u5982\u4f55\u5728Junos\u4e2d\u56de\u6eda\u5230\u4e0a\u4e00\u4e2a\u914d\u7f6e\uff1f" },
                        choices: {
                            en: ["rollback 1 then commit", "undo last", "restore previous", "reload saved-config"],
                            zh: ["rollback 1 \u7136\u540e commit", "undo last", "restore previous", "reload saved-config"]
                        },
                        correct: 0,
                        hint: { en: "Junos keeps numbered rollback files. 0 = current active, 1 = previous, 2 = two changes ago, etc.", zh: "Junos\u4fdd\u5b58\u7f16\u53f7\u7684\u56de\u6eda\u6587\u4ef6\u30020=\u5f53\u524d\u6d3b\u52a8\uff0c1=\u4e0a\u4e00\u4e2a\uff0c2=\u4e24\u6b21\u524d\u3002" },
                        explain: { en: "'rollback 1' loads the previous config into your candidate config, then 'commit' applies it. Junos keeps up to 50 rollback files (rollback 0 through 49). This is one of Junos' most powerful features -- you can always undo mistakes!", zh: "'rollback 1'\u5c06\u4e0a\u4e00\u4e2a\u914d\u7f6e\u52a0\u8f7d\u5230\u5019\u9009\u914d\u7f6e\uff0c\u7136\u540e'commit'\u5e94\u7528\u3002Junos\u4fdd\u5b58\u6700\u591a50\u4e2a\u56de\u6eda\u6587\u4ef6\u3002\u8fd9\u662fJunos\u6700\u5f3a\u5927\u7684\u529f\u80fd\u4e4b\u4e00\uff01" },
                        xp: 15
                    },
                    {
                        q: { en: "Which Juniper product series is primarily used as a firewall/security device?", zh: "\u54ea\u4e2aJuniper\u4ea7\u54c1\u7cfb\u5217\u4e3b\u8981\u7528\u4f5c\u9632\u706b\u5899/\u5b89\u5168\u8bbe\u5907\uff1f" },
                        choices: { en: ["MX Series", "EX Series", "SRX Series", "QFX Series"], zh: ["MX\u7cfb\u5217", "EX\u7cfb\u5217", "SRX\u7cfb\u5217", "QFX\u7cfb\u5217"] },
                        correct: 2,
                        hint: { en: "S-R-X: think Security.", zh: "S-R-X\uff1a\u60f3\u60f3Security\uff08\u5b89\u5168\uff09\u3002" },
                        explain: { en: "SRX = Security. MX = Routers (ISP/enterprise edge), EX = Ethernet switches (campus/branch), QFX = Data center switches, SRX = Firewalls/security. All run Junos!", zh: "SRX = \u5b89\u5168\u3002MX = \u8def\u7531\u5668\uff0cEX = \u4ee5\u592a\u7f51\u4ea4\u6362\u673a\uff0cQFX = \u6570\u636e\u4e2d\u5fc3\u4ea4\u6362\u673a\uff0cSRX = \u9632\u706b\u5899/\u5b89\u5168\u3002\u5168\u90e8\u8fd0\u884cJunos\uff01" },
                        xp: 15
                    }
                ]
            },
            {
                type: "boss",
                questions: [
                    {
                        q: { en: "BOSS FIGHT! You SSH into a Juniper MX router. You need to configure interface ge-0/0/1 with IP 172.16.0.1/30 and verify it works. Put the steps in order:", zh: "BOSS\u6218\uff01\u4f60SSH\u5230Juniper MX\u8def\u7531\u5668\u3002\u9700\u8981\u914d\u7f6e\u63a5\u53e3ge-0/0/1\u7684IP\u4e3a172.16.0.1/30\u5e76\u9a8c\u8bc1\u3002\u6b63\u786e\u987a\u5e8f\u662f\uff1f" },
                        choices: {
                            en: [
                                "configure > set interfaces ge-0/0/1 unit 0 family inet address 172.16.0.1/30 > show | compare > commit > show interfaces ge-0/0/1 terse",
                                "set interfaces ge-0/0/1 ip 172.16.0.1/30 > save > show interfaces",
                                "show | compare > commit > configure > set interfaces ge-0/0/1 address 172.16.0.1/30",
                                "configure > commit > set interfaces ge-0/0/1 unit 0 family inet address 172.16.0.1/30"
                            ],
                            zh: [
                                "configure > set interfaces... > show | compare > commit > show interfaces terse",
                                "set interfaces... ip... > save > show interfaces",
                                "show | compare > commit > configure > set interfaces...",
                                "configure > commit > set interfaces..."
                            ]
                        },
                        correct: 0,
                        hint: { en: "The Junos workflow: enter config mode, make changes, review changes, commit, verify.", zh: "Junos\u5de5\u4f5c\u6d41\u7a0b\uff1a\u8fdb\u5165\u914d\u7f6e\u6a21\u5f0f\u3001\u505a\u66f4\u6539\u3001\u5ba1\u67e5\u3001\u63d0\u4ea4\u3001\u9a8c\u8bc1\u3002" },
                        explain: { en: "The Junos workflow: 1) 'configure' to enter config mode, 2) 'set' commands to make changes, 3) 'show | compare' to review your diff, 4) 'commit' to apply, 5) operational commands to verify. This disciplined approach prevents mistakes!", zh: "Junos\u5de5\u4f5c\u6d41\u7a0b\uff1a1) 'configure'\u8fdb\u5165\u914d\u7f6e\u6a21\u5f0f\uff0c2) 'set'\u505a\u66f4\u6539\uff0c3) 'show | compare'\u5ba1\u67e5diff\uff0c4) 'commit'\u5e94\u7528\uff0c5) \u64cd\u4f5c\u547d\u4ee4\u9a8c\u8bc1\u3002\u8fd9\u79cd\u89c4\u8303\u65b9\u6cd5\u9632\u6b62\u9519\u8bef\uff01" },
                        xp: 25
                    },
                    {
                        q: { en: "BOSS FIGHT! You're configuring a remote Juniper router over SSH. You accidentally remove the management IP. How could 'commit confirmed' have saved you?", zh: "BOSS\u6218\uff01\u4f60\u901a\u8fc7SSH\u914d\u7f6e\u8fdc\u7a0bJuniper\u8def\u7531\u5668\u3002\u4f60\u610f\u5916\u5220\u9664\u4e86\u7ba1\u7406IP\u3002'commit confirmed'\u5982\u4f55\u6551\u4f60\uff1f" },
                        choices: {
                            en: [
                                "It auto-rolls back after the timeout, restoring your management IP and SSH access",
                                "It sends you an email alert before committing",
                                "It blocks you from deleting management interfaces",
                                "It creates a VPN tunnel to maintain access"
                            ],
                            zh: [
                                "\u8d85\u65f6\u540e\u81ea\u52a8\u56de\u6eda\uff0c\u6062\u590d\u7ba1\u7406IP\u548cSSH\u8bbf\u95ee",
                                "\u63d0\u4ea4\u524d\u53d1\u90ae\u4ef6\u63d0\u9192",
                                "\u963b\u6b62\u4f60\u5220\u9664\u7ba1\u7406\u63a5\u53e3",
                                "\u521b\u5efaVPN\u96a7\u9053\u4fdd\u6301\u8bbf\u95ee"
                            ]
                        },
                        correct: 0,
                        hint: { en: "If 'commit confirmed 10' was used and you lose access, you can't type 'commit' to confirm. What happens after 10 minutes?", zh: "\u5982\u679c\u7528\u4e86'commit confirmed 10'\u4f46\u5931\u53bb\u8bbf\u95ee\uff0c\u4f60\u65e0\u6cd5\u8f93\u5165'commit'\u786e\u8ba4\u300210\u5206\u949f\u540e\u4f1a\u600e\u6837\uff1f" },
                        explain: { en: "'commit confirmed' is the #1 safety tool for remote work! If your change breaks access, you can't confirm, so Junos rolls back to the previous working config after the timer expires. ALWAYS use 'commit confirmed' when making changes that could affect your management path!", zh: "'commit confirmed'\u662f\u8fdc\u7a0b\u5de5\u4f5c\u7684\u7b2c\u4e00\u5b89\u5168\u5de5\u5177\uff01\u5982\u679c\u66f4\u6539\u65ad\u5f00\u8bbf\u95ee\uff0c\u4f60\u65e0\u6cd5\u786e\u8ba4\uff0cJunos\u5c31\u5728\u8ba1\u65f6\u5668\u5230\u671f\u540e\u56de\u6eda\u5230\u4e4b\u524d\u7684\u5de5\u4f5c\u914d\u7f6e\u3002\u505a\u53ef\u80fd\u5f71\u54cd\u7ba1\u7406\u8def\u5f84\u7684\u66f4\u6539\u65f6\u59cb\u7ec8\u7528'commit confirmed'\uff01" },
                        xp: 30
                    },
                    {
                        q: { en: "GRAND FINALE! A ticket says: 'PC on port ge-0/0/5 can't reach the server at 10.0.1.100.' Using everything you've learned, what's the correct troubleshooting order?", zh: "\u5927\u7ed3\u5c40\uff01\u5de5\u5355\u8bf4\uff1a'\u7aef\u53e3ge-0/0/5\u4e0a\u7684PC\u65e0\u6cd5\u8bbf\u95ee10.0.1.100\u7684\u670d\u52a1\u5668\u3002'\u7528\u4f60\u5b66\u5230\u7684\u6240\u6709\u77e5\u8bc6\uff0c\u6b63\u786e\u7684\u6545\u969c\u6392\u9664\u987a\u5e8f\u662f\uff1f" },
                        choices: {
                            en: [
                                "L1: show interfaces ge-0/0/5 (link up?) > L2: show ethernet-switching table (MAC learned?) > show arp (IP-to-MAC?) > L3: show route 10.0.1.100 (route exists?) > ping 10.0.1.100",
                                "ping 10.0.1.100 > show route > restart the switch",
                                "show arp > show route > show interfaces > ping",
                                "Reboot the switch first, then check if it works"
                            ],
                            zh: [
                                "L1: show interfaces ge-0/0/5 (\u94fe\u8def\u5f00?) > L2: show ethernet-switching table (MAC\u5b66\u5230?) > show arp (IP\u5230MAC?) > L3: show route 10.0.1.100 (\u8def\u7531\u5b58\u5728?) > ping",
                                "ping > show route > \u91cd\u542f\u4ea4\u6362\u673a",
                                "show arp > show route > show interfaces > ping",
                                "\u5148\u91cd\u542f\u4ea4\u6362\u673a\uff0c\u518d\u68c0\u67e5"
                            ]
                        },
                        correct: 0,
                        hint: { en: "Remember the OSI model -- troubleshoot bottom-up! Layer 1 first (physical), then Layer 2 (MAC/switching), then Layer 3 (IP/routing).", zh: "\u8bb0\u4f4fOSI\u6a21\u578b\u2014\u2014\u81ea\u5e95\u5411\u4e0a\u6392\u67e5\uff01\u5148\u7b2c1\u5c42\uff08\u7269\u7406\uff09\uff0c\u7136\u540e\u7b2c2\u5c42\uff08MAC/\u4ea4\u6362\uff09\uff0c\u7136\u540e\u7b2c3\u5c42\uff08IP/\u8def\u7531\uff09\u3002" },
                        explain: { en: "This ties EVERYTHING together! Bottom-up troubleshooting on Junos: 1) Check physical link (L1), 2) Check MAC learning (L2), 3) Check ARP (L2-L3 bridge), 4) Check routing (L3), 5) Test connectivity. Each Junos command maps directly to an OSI layer. You now think like a Juniper network engineer!", zh: "\u8fd9\u628a\u6240\u6709\u77e5\u8bc6\u4e32\u8054\u8d77\u6765\uff01Junos\u4e0a\u7684\u81ea\u5e95\u5411\u4e0a\u6545\u969c\u6392\u9664\uff1a1) \u68c0\u67e5\u7269\u7406\u94fe\u8def(L1)\uff0c2) \u68c0\u67e5MAC\u5b66\u4e60(L2)\uff0c3) \u68c0\u67e5ARP(L2-L3\u6865\u63a5)\uff0c4) \u68c0\u67e5\u8def\u7531(L3)\uff0c5) \u6d4b\u8bd5\u8fde\u63a5\u3002\u6bcf\u4e2aJunos\u547d\u4ee4\u76f4\u63a5\u5bf9\u5e94OSI\u5c42\u3002\u4f60\u73b0\u5728\u50cfJuniper\u7f51\u7edc\u5de5\u7a0b\u5e08\u4e00\u6837\u601d\u8003\u4e86\uff01" },
                        xp: 35
                    }
                ],
                junos: {
                    en: "You've completed Network Quest! You now understand the OSI layers, how Ethernet/MAC/ARP work, IPv4/IPv6 addressing, TCP vs UDP, and how all of it maps to real Junos commands. Key Junos commands to practice: 'show interfaces terse', 'show ethernet-switching table', 'show arp', 'show route', 'show security flow session', 'configure', 'set', 'show | compare', 'commit', 'commit confirmed', and 'rollback'. You're ready to start labbing with Junos!",
                    zh: "\u4f60\u5b8c\u6210\u4e86\u7f51\u7edc\u63a2\u9669\uff01\u4f60\u73b0\u5728\u7406\u89e3\u4e86OSI\u5c42\u6b21\u3001\u4ee5\u592a\u7f51/MAC/ARP\u5de5\u4f5c\u539f\u7406\u3001IPv4/IPv6\u5730\u5740\u3001TCP\u548cUDP\uff0c\u4ee5\u53ca\u8fd9\u4e9b\u5982\u4f55\u6620\u5c04\u5230\u5b9e\u9645Junos\u547d\u4ee4\u3002\u8981\u7ec3\u4e60\u7684\u5173\u952eJunos\u547d\u4ee4\uff1a'show interfaces terse'\u3001'show ethernet-switching table'\u3001'show arp'\u3001'show route'\u3001'configure'\u3001'set'\u3001'show | compare'\u3001'commit'\u3001'commit confirmed'\u548c'rollback'\u3002\u4f60\u5df2\u7ecf\u51c6\u5907\u597d\u5f00\u59cb\u7528Junos\u505a\u5b9e\u9a8c\u4e86\uff01"
                }
            }
        ]
    }
];
