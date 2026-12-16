export const site = {
  name: "Sachin Gautam",
  role: "Cybersecurity Analyst | SOC Operations & Threat Hunting",
  tagline:
    "Defending networks through real-time detection, threat hunting, and incident response.",
  email: "sachingautam0b@gmail.com",
  location: "Kathmandu, Nepal",
  domain: "sachin01.com.np",
  url: "https://sachin01.com.np",
  summary:
    "Sachin Gautam is a SOC analyst in Kathmandu, Nepal: SIEM monitoring, incident investigation and threat hunting at Cryptogen Nepal, plus open-source Python security tools such as MAC SIEM and an OSINT footprint tracker.",
  social: {
    github: "https://github.com/sachin0091",
    linkedin: "https://www.linkedin.com/in/sachingautam01",
    tryhackme: "https://tryhackme.com/p/sachin01",
  },
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    title: "Associate SOC Analyst",
    company: "Cryptogen Nepal Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    start: "Aug 2025",
    end: "Mar 2026",
    points: [
      "Monitored and triaged security alerts for multiple clients in a 24/7 SOC.",
      "Built and tuned SIEM detection rules and dashboards in LogPoint, FortiSIEM and LogRhythm.",
      "Investigated incidents, gathered evidence and coordinated containment with client teams.",
      "Hunted for suspicious activity mapped to MITRE ATT&CK and improved SOC playbooks.",
      "Trained new analysts and wrote incident reports with clear recommendations.",
    ],
  },
  {
    title: "SOC Analyst Intern",
    company: "Cryptogen Nepal Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    start: "Jun 2025",
    end: "Jul 2025",
    points: [
      "Supported real-time SIEM monitoring and alert analysis across multiple client environments.",
      "Investigated phishing campaigns, suspicious domains, and IP addresses using threat intelligence tools.",
      "Connected related log events and helped assess security incidents.",
      "Contributed to threat hunting and digital forensic investigations as part of the SOC team.",
    ],
  },
  {
    title: "Cybersecurity Intern",
    company: "Hack Secure",
    location: "Remote, India",
    start: "Apr 2025",
    end: "May 2025",
    points: [
      "Conducted vulnerability scanning across lab network environments using Nmap and Metasploit.",
      "Participated in simulated penetration testing exercises to identify gaps in security controls.",
      "Wrote technical reports summarising vulnerabilities, their potential impact, and remediation steps.",
    ],
  },
];

export type ProjectPreview = "siem" | "osint" | "mobile" | "adb";

export type Project = {
  name: string;
  description: string;
  tags: string[];
  link: string;
  /** Big projects get a full card with a live UI preview. */
  featured?: ProjectPreview;
  points?: string[];
};

export const projects: Project[] = [
  {
    name: "MAC SIEM",
    description:
      "A local SIEM-style dashboard that shows which app on a Mac opened each network connection, where it goes, and how much data it moves.",
    points: [
      "Per-app connections with remote host, country, ASN and bytes",
      "Detection rules in YAML with alerts and severity levels",
      "Baseline learning flags new apps and new destinations",
    ],
    tags: ["Python", "SQLite", "GeoIP", "Detection rules"],
    link: "https://github.com/Sachin0091/mac-siem",
    featured: "siem",
  },
  {
    name: "OSINT Digital Footprint Tracker",
    description:
      "A local OSINT aggregator: give it a username, email, phone number or photo and it collects what public sources reveal, then links it in a graph.",
    points: [
      "Username enumeration across 75 platforms",
      "Email breach signals, phone lookup and image EXIF/GPS",
      "Correlation graph and SQLite scan history to compare re-scans",
    ],
    tags: ["Python", "FastAPI", "OSINT"],
    link: "https://github.com/Sachin0091/osint-digital-footprint-tracker",
    featured: "osint",
  },
  {
    name: "Secure App",
    description:
      "A React Native app that runs security checks on the phone itself: scan a URL, check an email against known breaches, and review device security status.",
    tags: ["React Native", "Expo", "Mobile security"],
    link: "https://github.com/Sachin0091/Secure-App",
    featured: "mobile",
  },
  {
    name: "Rato Daku",
    description:
      "A collaborative Android testing tool that uses ADB to find vulnerabilities and security misconfigurations on connected devices.",
    tags: ["Android", "ADB", "Mobile security"],
    link: "https://github.com/pbscybsec/Rato_Daku",
    featured: "adb",
  },
  {
    name: "Phishing Website Detector",
    description: "Scans a web page for fake login forms, brand impersonation and hidden iframes.",
    tags: ["Python", "Phishing"],
    link: "https://github.com/Sachin0091/phishing-website-detector",
  },
  {
    name: "Malicious IP Analyzer",
    description: "Pulls AbuseIPDB reputation and WHOIS details for an IP in one report for alert triage.",
    tags: ["Python", "AbuseIPDB", "WHOIS"],
    link: "https://github.com/Sachin0091/MaliciousIPAnalyser",
  },
  {
    name: "URL Safety Checker",
    description: "Rates a link's phishing risk from its domain and characters, with optional TLS and redirect checks.",
    tags: ["Python", "Phishing"],
    link: "https://github.com/Sachin0091/url-safety-checker",
  },
  {
    name: "Network Port Scanner",
    description: "Multi-threaded TCP scanner that names common services such as SSH, HTTP and RDP.",
    tags: ["Python", "Networking"],
    link: "https://github.com/Sachin0091/network-port-scanner",
  },
  {
    name: "File Encryption Tool",
    description: "Encrypts files with Fernet and a passphrase-derived key, using a fresh PBKDF2 salt per file.",
    tags: ["Python", "Cryptography"],
    link: "https://github.com/Sachin0091/file-encryption-decryption-tool",
  },
  {
    name: "Login Authentication System",
    description: "Salted password hashing with lockout after repeated failed attempts and generic error messages.",
    tags: ["Python", "Auth"],
    link: "https://github.com/Sachin0091/login-authentication-system",
  },
  {
    name: "Face Recognition Attendance",
    description: "Registers faces and marks attendance automatically, with an admin view of records.",
    tags: ["Python", "Flask", "OpenCV"],
    link: "https://github.com/Sachin0091/Face-Recognition-Attendence-System",
  },
  {
    name: "IP Address Info Finder",
    description: "Looks up the location, provider and network details of an IP address.",
    tags: ["Python", "OSINT"],
    link: "https://github.com/Sachin0091/ip-address-info-finder",
  },
  {
    name: "Password Strength Checker",
    description: "Scores a password on length, patterns and variety, and explains how to improve it.",
    tags: ["Python"],
    link: "https://github.com/Sachin0091/password-strength-checker",
  },
  {
    name: "Password Generator",
    description: "Generates random passwords with Python's secrets module and configurable character sets.",
    tags: ["Python"],
    link: "https://github.com/Sachin0091/password-generator",
  },
  {
    name: "Caesar Cipher Tool",
    description: "Encrypts text with a Caesar shift and cracks it by frequency analysis across all 26 shifts.",
    tags: ["Python", "Cryptography"],
    link: "https://github.com/Sachin0091/caesar-cipher-text-encryptor",
  },
];

export const achievements: string[] = [
  "Identified and reported security vulnerabilities in a local web platform including unauthorised access and enumeration issues, with recommended fixes.",
  "Reported a fraudulent online scam to the Cyber Bureau, contributing to the apprehension of the individual responsible.",
  "Active contributor to a cybersecurity club focused on dark web monitoring, reporting data leaks, and identifying malicious online activity.",
  "Consistent participant in CTF competitions on TryHackMe and Blue Team Labs Online with top-tier rankings.",
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  { name: "Fortinet Certified Fundamentals Cybersecurity", issuer: "Fortinet", date: "Jul 2025" },
  { name: "Getting Started in Cybersecurity 3.0", issuer: "Fortinet", date: "Jul 2025" },
  { name: "Introduction to the Threat Landscape 3.0", issuer: "Fortinet", date: "Jul 2025" },
  { name: "Python Essentials 1", issuer: "Cisco Networking Academy", date: "Mar 2025" },
  { name: "AWS Cloud Quest: Cloud Practitioner", issuer: "Amazon Web Services", date: "Feb 2025" },
  { name: "Ethical Hacker", issuer: "Cisco Networking Academy", date: "Sep 2024" },
  { name: "Cyber Threat Management", issuer: "Cisco Networking Academy", date: "Sep 2024" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Nov 2024" },
  { name: "AWS Academy: Cloud Web Application Builder", issuer: "Amazon Web Services", date: "Sep 2024" },
  { name: "ISO/IEC 27001:2022 Information Security Associate", issuer: "SkillFront", date: "2024" },
  { name: "Introduction to Critical Infrastructure Protection", issuer: "OPSWAT Academy", date: "2024" },
  { name: "Introduction to Networking", issuer: "HTB Academy", date: "2024" },
];

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
};

export const education: EducationItem[] = [
  {
    degree: "BScIT (Bachelor of Science in Information Technology)",
    school: "Presidential Graduate School",
    location: "Baneshwor, Kathmandu",
    start: "Jul 2022",
    end: "Present",
  },
  {
    degree: "+2 Science (Computer Science)",
    school: "Little Angels College",
    location: "Hattiban, Lalitpur",
    start: "2020",
    end: "2022",
  },
  {
    degree: "Secondary Education Examination (SEE)",
    school: "Bardiya Academy and Polytechnic Research Centre",
    location: "Bardiya",
    start: "2010",
    end: "2020",
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Security operations",
    items: ["Security monitoring", "Alert triage", "Incident response", "Threat hunting", "Log correlation", "Detection tuning"],
  },
  { category: "SIEM platforms", items: ["LogPoint", "FortiSIEM", "LogRhythm"] },
  { category: "Frameworks", items: ["MITRE ATT&CK", "Cyber Kill Chain"] },
  { category: "Security tools", items: ["Nmap", "Metasploit", "Kali Linux", "Wireshark"] },
  { category: "Threat analysis", items: ["OSINT", "Phishing investigations", "Domain and IP checks", "Digital forensics"] },
  { category: "Networking", items: ["TCP/IP", "DNS", "HTTP", "Packet analysis", "Active Directory"] },
  { category: "Code and cloud", items: ["Python", "Bash", "JavaScript", "AWS Cloud Practitioner"] },
  { category: "Languages", items: ["Nepali", "Hindi", "English"] },
];

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
];
