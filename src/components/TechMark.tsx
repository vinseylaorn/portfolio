import Image from 'next/image'
import { basePath } from '../data'

const marks: Record<string, string> = {
  HTML5: 'html5',
  CSS: 'css',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'Vue.js': 'vuedotjs',
  'Nuxt.js': 'nuxt',
  React: 'react',
  'Next.js': 'nextdotjs',
  'Tailwind CSS': 'tailwindcss',
  PHP: 'php',
  Laravel: 'laravel',
  Java: 'openjdk',
  'Spring Boot': 'springboot',
  MySQL: 'mysql',
  PostgreSQL: 'postgresql',
  Git: 'git',
  GitHub: 'github',
  Docker: 'docker',
  Vercel: 'vercel',
  Hostinger: 'hostinger',
  'GitHub Pages': 'github',
  Claude: 'claude',
  Gemini: 'googlegemini',
  DeepSeek: 'deepseek',
  v0: 'v0',
  'draw.io': 'diagramsdotnet',
  Postman: 'postman',
  Figma: 'figma',
}

export function TechMark({ name }: { name: string }) {
  const mark = marks[name]
  if (!mark) return null
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="tech-mark">
      <use href={basePath + '/images/technology.svg#' + mark} />
    </svg>
  )
}

export function Wordmark() {
  return (
    <>
      <Image className="brand-avatar rounded-lg" src={basePath + '/images/avatar.webp'} width={36} height={36} alt="" />
      <span>
        vinseyla<span className="brand-domain">.dev</span>
      </span>
    </>
  )
}
