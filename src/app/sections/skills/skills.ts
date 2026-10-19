import { Component, inject } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate-pipe';
import { Translation } from '../../services/translation/translation';

interface Skill {
  name: string;
  icon?: string;       
}

interface SkillGroup {
  categoryKey: string;  
  accent: string;
  items: Skill[];
}

@Component({
  selector: 'app-skills',
  imports: [TranslatePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  t = inject(Translation);

   groups: SkillGroup[] = [

      {
      categoryKey: 'skills.cloud',
      accent: 'var(--blue)',
      items: [
        { name: 'AWS', icon: 'mdi:aws' },
        { name: 'Microsoft Azure', icon: 'mdi:microsoft-azure' },
        { name: 'OpenStack', icon: 'simple-icons:openstack' },
      ],
    },
    {
      categoryKey: 'skills.iac',
      accent: 'var(--pink)',
      items: [
        { name: 'Terraform', icon: 'mdi:terraform' },
        { name: 'Ansible', icon: 'mdi:ansible' },
      ],
    },
    {
      categoryKey: 'skills.containers',
      accent: 'var(--plum)',
      items: [
        { name: 'Docker', icon: 'mdi:docker' },
        { name: 'Docker Compose' },
        { name: 'Kubernetes', icon: 'mdi:kubernetes' },
        { name: 'Helm', icon: 'simple-icons:helm' },
      ],
    },
    {
      categoryKey: 'skills.cicd',
      accent: 'var(--blue)',
      items: [
        { name: 'GitHub Actions', icon: 'devicon-plain:githubactions' },
        { name: 'Jenkins', icon: 'file-icons:jenkins' },
        { name: 'Argo CD', icon: 'simple-icons:argo' },
        { name: 'GitOps' },
      ],
    },
    {
      categoryKey: 'skills.security',
      accent: 'var(--pink)',
      items: [
        { name: 'Trivy', icon: 'simple-icons:trivy' },
        { name: 'Gitleaks' },
        { name: 'OPA / Conftest' },
        { name: 'HashiCorp Vault', icon: 'simple-icons:vault' },
        { name: 'External Secrets Operator' },
        { name: 'Falco', icon: 'simple-icons:falco' },
        { name: 'Tetragon / eBPF' },
        { name: 'Linkerd', icon: 'simple-icons:linkerd' },
        { name: 'IAM / RBAC' },
        { name: 'Kubernetes Network Policies' },
        { name: 'TLS / SSL' },
        { name: 'UFW' },
        { name: 'Fail2ban' },
        { name: 'OAuth2 / OIDC' },
      ],
    },
    {
      categoryKey: 'skills.observability',
      accent: 'var(--plum)',
      items: [
        { name: 'Prometheus', icon: 'simple-icons:prometheus' },
        { name: 'Grafana', icon: 'simple-icons:grafana' },
        { name: 'Alertmanager' },
        { name: 'Loki' },
        { name: 'Promtail' },
        { name: 'Node Exporter' },
        { name: 'cAdvisor' },
      ],
    },
    {
      categoryKey: 'skills.networking',
      accent: 'var(--blue)',
      items: [
        { name: 'Nginx', icon: 'simple-icons:nginx' },
        { name: 'HAProxy', icon: 'devicon-plain:haproxy' },
        { name: 'VLANs' },
        { name: 'OSPF' },
        { name: 'HSRP' },
        { name: 'DNS / dnsmasq' },
        { name: 'Security Groups' },
      ],
    },
    {
      categoryKey: 'skills.distributed',
      accent: 'var(--pink)',
      items: [
        { name: 'Apache Kafka', icon: 'simple-icons:apachekafka' },
        { name: 'ZooKeeper' },
      ],
    },
    {
      categoryKey: 'skills.databases',
      accent: 'var(--plum)',
      items: [
        { name: 'PostgreSQL', icon: 'lineicons:postgresql' },
        { name: 'MySQL', icon: 'lineicons:mysql' },
        { name: 'SQL Server', icon: 'devicon-plain:microsoftsqlserver' },
        { name: 'MinIO' },
      ],
    },
    {
      categoryKey: 'skills.os',
      accent: 'var(--blue)',
      items: [
        { name: 'Linux', icon: 'mdi:linux' },
        { name: 'Ubuntu', icon: 'mdi:ubuntu' },
        { name: 'Debian', icon: 'mdi:debian' },
        { name: 'Windows Server', icon: 'mdi:windows' },
      ],
    },
    {
      categoryKey: 'skills.backend',
      accent: 'var(--pink)',
      items: [
        { name: 'NestJS', icon: 'file-icons:nestjs' },
        { name: 'FastAPI', icon: 'simple-icons:fastapi' },
        { name: 'Node.js', icon: 'mdi:nodejs' },
        { name: 'Spring Boot', icon: 'simple-icons:springboot' },
        { name: 'Symfony', icon: 'simple-icons:symfony' },
        { name: 'PHP', icon: 'mdi:language-php' },
      ],
    },
    {
      categoryKey: 'skills.frontend',
      accent: 'var(--plum)',
      items: [
        { name: 'Angular', icon: 'mdi:angular' },
        { name: 'React', icon: 'mdi:react' },
      ],
    },
    {
      categoryKey: 'skills.languages',
      accent: 'var(--blue)',
      items: [
        { name: 'Python', icon: 'akar-icons:python-fill' },
        { name: 'Java', icon: 'ri:java-fill' },
        { name: 'Go', icon: 'simple-icons:go' },
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'C' },
        { name: 'C++' },
        { name: 'Bash', icon: 'hugeicons:bash' },
        { name: 'SQL' },
      ],
    },
    {
      categoryKey: 'skills.versioncontrol',
      accent: 'var(--pink)',
      items: [
        { name: 'Git', icon: 'mdi:git' },
        { name: 'GitHub', icon: 'mdi:github' },
        { name: 'GitLab', icon: 'simple-icons:gitlab' },
        { name: 'Gitea', icon: 'simple-icons:gitea' },
      ],
    },
  ];

  iconUrl(slug: string): string {
    return `https://cdn.simpleicons.org/${slug}/${this.hexColor()}`;
  }

  private hexColor(): string {
    return '8b8aa3'; 
  }
}