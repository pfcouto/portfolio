export interface ExperienceItem {
	role: string;
	organization: string;
	period: string;
	summary: string;
	points: string[];
	publication?: {
		title: string;
		venue: string;
		url: string;
	};
}

export interface EducationItem {
	degree: string;
	field: string;
	institution: string;
	period: string;
}

export interface SkillGroup {
	label: string;
	items: string[];
}

export interface PhotoItem {
	id: string;
	src?: string;
	alt: string;
	label: string;
	hint: string;
	ratio: string;
	position?: string;
}

export const profile = {
	name: 'Pedro Félix Couto',
	shortName: 'Pedro Couto',
	handle: 'pfcouto.eu.org',
	role: 'AI Engineer',
	tagline: 'AI Engineer building on-prem LLM inference stacks and RAG pipelines, and shipping mobile and web apps on the side.',
	bio: 'AI Engineer with a Master in Computer Engineering and 3+ years across applied AI research and production Machine Learning. Professionally at Syone, I build on-premises vLLM inference stacks, RAG pipelines, and speech/NLP systems. On the side, I enjoy building full-stack mobile and web products from scratch as a hobby.',
	shortBio:
		'Professionally, I build on-prem LLM inference stacks and agentic RAG pipelines. On the side, I build full-stack mobile and web apps as a hobby.',
	email: 'pedrocouto2001@gmail.com',
	links: {
		email: 'mailto:pedrocouto2001@gmail.com',
		github: 'https://github.com/pfcouto',
		linkedin: 'https://www.linkedin.com/in/pedro-f-couto/',
		cv: '/cv',
	},
	languages: ['Portuguese', 'English'],
	experience: [
		{
			role: 'AI Engineer',
			organization: 'Syone',
			period: '02/2025 - Present',
			summary:
				'Own on-premises LLM serving infrastructure and architect production generative AI, NLP, and speech systems.',
			points: [
				'Deploy and maintain containerized vLLM instances on on-premises RHEL servers with Docker, Prometheus, and Grafana.',
				'Lead evaluation, selection, configuration, and lifecycle management for locally hosted open-weight LLMs.',
				'Build end-to-end RAG systems and agentic workflows with LangChain, LangGraph, PydanticAI, and the OpenAI SDK.',
				'Fine-tune transformer models (BERT) for domain NLP classification and integrate Whisper ASR tracked with MLflow.',
			],
		},
		{
			role: 'Researcher II',
			organization: 'Polytechnic University of Leiria',
			period: '09/2022 - 10/2024',
			summary:
				'Applied computer vision research for autonomous greenhouse harvesting and collaborative dataset tooling.',
			points: [
				'Designed computer vision pipelines for fruit detection, ripeness classification, and robotic coordination for my M.Sc. thesis.',
				'Engineered a web-based collaborative image annotation platform built for domain experts without ML tooling backgrounds.',
			],
			publication: {
				title:
					'Empowering Non-Experts: A Web-Based Solution for Collaborative Image Annotation in Machine Learning Models for Computer Vision',
				venue: 'SpliTech 2024 (Published & Presented)',
				url: 'https://doi.org/10.23919/SpliTech61897.2024.10612329',
			},
		},
	] satisfies ExperienceItem[],
	education: [
		{
			degree: 'Master of Science',
			field: 'Computer Engineering - Mobile Computing',
			institution: 'Polytechnic University of Leiria',
			period: '09/2022 - 12/2024',
		},
		{
			degree: 'Bachelor of Science',
			field: 'Computer Engineering',
			institution: 'Polytechnic University of Leiria',
			period: '09/2019 - 07/2022',
		},
	] satisfies EducationItem[],
	skills: [
		{
			label: 'AI & Machine Learning',
			items: [
				'PyTorch',
				'vLLM',
				'LangChain',
				'LangGraph',
				'PydanticAI',
				'OpenAI SDK',
				'MLflow',
				'RAG',
				'BERT',
				'Whisper (ASR)',
			],
		},
		{
			label: 'Infrastructure & Ops',
			items: [
				'Linux (RHEL)',
				'Docker',
				'Kubernetes',
				'Terraform',
				'Prometheus',
				'Grafana',
				'AWS',
				'GitHub Actions',
			],
		},
		{
			label: 'Languages & Product',
			items: [
				'Python',
				'TypeScript',
				'Go',
				'Kotlin Multiplatform',
				'SQL',
				'JavaScript',
				'C',
				'Next.js',
				'Astro',
			],
		},
	] satisfies SkillGroup[],
	photoSlots: [
		{
			id: 'portrait',
			src: '/images/me/portrait.jpg',
			alt: 'Pedro Félix Couto overlooking the coast at golden hour',
			label: 'Portrait',
			hint: 'public/images/me/portrait.jpg',
			ratio: '4:5',
			position: '56% 24%',
		},
		{
			id: 'robotics-arm',
			src: '/images/me/robotics-arm.jpg',
			alt: 'Robotic harvesting arm equipped with an Intel RealSense camera aimed at hanging tomato vines in the CIIC lab',
			label: 'Autonomous harvesting lab',
			hint: 'public/images/me/robotics-arm.jpg',
			ratio: '4:3',
			position: '50% 45%',
		},
		{
			id: 'lab-drones',
			src: '/images/me/lab-drones.jpg',
			alt: 'Custom UAVs and computer vision tomato targets on the CIIC robotics lab workbench',
			label: 'UAV & vision bench',
			hint: 'public/images/me/lab-drones.jpg',
			ratio: '16:10',
			position: '50% 50%',
		},
		{
			id: 'moment',
			alt: 'Optional fourth personal photo slot',
			label: 'Add 4th photo',
			hint: 'public/images/me/moment.webp',
			ratio: '3:4',
		},
	] satisfies PhotoItem[],
};
