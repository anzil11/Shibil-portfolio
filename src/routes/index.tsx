import { createFileRoute } from '@tanstack/react-router';
import { Portfolio } from '@/components/Portfolio';
const title = 'Muhammed Shibil K | PHP Laravel Developer | Full-Stack Web Developer';
const description = 'Explore the professional portfolio of Muhammed Shibil K, a PHP Laravel Developer and Full-Stack Web Developer skilled in Laravel, PHP, CodeIgniter, MySQL, RESTful APIs, database optimization, server management, and technical team leadership.';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }),
 component: Portfolio,
});
