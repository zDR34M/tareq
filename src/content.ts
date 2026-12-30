// All the text you are likely to change lives in this file.

export const links = {
  github: 'https://github.com/zDR34M',
  linkedin: 'https://www.linkedin.com/in/tareq-suliman/',
};

export interface Project {
  title: string;
  description: string;
  tools: string[];
  code: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: 'RevBot',
    description:
      'A Discord music bot with its own web player. Restart it in the middle of a song and it carries on from the same second. Server moderation runs from the same panel.',
    tools: ['Node.js', 'discord.js'],
    code: `${links.github}/revbot`,
  },
  {
    title: 'CloudGuru',
    description:
      'A Flask service on AWS with its whole infrastructure written as code. Each push to main builds an image and redeploys it.',
    tools: ['Terraform', 'ECS Fargate', 'Docker', 'GitHub Actions'],
    code: `${links.github}/CloudGuru`,
  },
  {
    title: 'Rick & Morty API',
    description:
      'A small REST service that filters characters from a public API, packaged as a Helm chart and run as two replicas on Kubernetes.',
    tools: ['Python', 'Kubernetes', 'Helm', 'CI/CD'],
    code: `${links.github}/rick-morty-devops`,
  },
  {
    title: 'AWS mini web app',
    description:
      'A visit counter and file uploader that runs behind a load balancer and scales with demand.',
    tools: ['Flask', 'EC2 Auto Scaling', 'DynamoDB', 'S3'],
    code: `${links.github}/aws-mini-web-app`,
  },
  {
    title: 'Financial Manager',
    description:
      'Tracks income, spending, savings goals and monthly payments. Everything stays in your browser.',
    tools: ['JavaScript', 'HTML', 'CSS'],
    code: `${links.github}/Financial-Manager`,
  },
  {
    title: 'Server monitor',
    description:
      'Checks CPU, memory and disk on a Linux server, and logs a warning when any of them passes 80%.',
    tools: ['Python', 'psutil', 'cron'],
    code: `${links.github}/server-monitor`,
  },
  {
    title: 'Particle network',
    description:
      'Drifting particles that link up when they come close and lean toward your cursor. No libraries.',
    tools: ['Canvas', 'JavaScript'],
    code: `${links.github}/Particle-Network-Animation`,
    demo: 'https://zdr34m.github.io/particle-network-animation-test/',
  },
];

export const skills = [
  { title: 'Hardware', items: 'Embedded C and C++, microcontrollers, sensors, circuit prototyping, lab testing' },
  { title: 'Software', items: 'Python, Flask, JavaScript, TypeScript, Node.js, React' },
  { title: 'Cloud', items: 'AWS, Docker, Kubernetes, Helm, Terraform, GitHub Actions' },
];
