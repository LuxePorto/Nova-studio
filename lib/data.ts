import { Project, Article, Testimonial, TeamMember } from '../types';

export const projects: Project[] = [
  { 
    id: 1, 
    title: 'E-Commerce Fashion Launch', 
    client: 'Aura Apparel', 
    description: 'Launched a new fashion brand on Instagram and TikTok, driving initial sales and brand awareness.', 
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    tagline: 'Crafting a viral launch for a modern fashion brand.',
    challenge: 'Aura Apparel needed to enter a saturated market and build a community from scratch. They needed a social-first strategy to generate buzz and drive their first wave of sales.',
    solution: 'We developed a multi-platform strategy focusing on Instagram Reels and TikTok. This involved influencer collaborations, a user-generated content contest, and targeted ad campaigns to build a highly engaged initial audience.',
    impact: 'The launch campaign generated over 10 million views and grew their Instagram following to 50k in the first month. The initial product line sold out within 48 hours of launch.',
    gallery: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80',
      'https://images.unsplash.com/photo-1509631199926-018d8d79a293?w=800&q=80',
      'https://images.unsplash.com/photo-1551489186-cf8726f5142b?w=800&q=80',
    ]
  },
  { 
    id: 2, 
    title: 'Restaurant Viral Campaign', 
    client: 'The Gilded Spoon', 
    description: 'UI/UX design for a mobile app connecting young students with professional mentors in their field of interest.', 
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    tagline: 'Putting a new restaurant on the map with a viral video campaign.',
    challenge: 'The Gilded Spoon, a new fine-dining restaurant, needed to quickly build a local following and drive reservations. Traditional marketing was slow and expensive.',
    solution: 'We created a series of high-energy, visually stunning Instagram Reels showcasing their signature dishes and unique ambiance. We partnered with local food bloggers to amplify the content, creating a sense of exclusivity and desire.',
    impact: 'The campaign resulted in a 400% increase in social media engagement and doubled their monthly reservations. One Reel went viral, reaching over 1 million local viewers and establishing the restaurant as a must-visit destination.',
    gallery: [
        'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80',
        'https://images.unsplash.com/photo-1579733979053-7484a0c5553a?w=800&q=80',
    ]
  },
  { 
    id: 3, 
    title: 'B2B Tech Engagement', 
    client: 'Innovate Solutions', 
    description: 'An interactive digital report showcasing the latest research and findings on sustainable environmental practices.', 
    imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80',
    tagline: 'Building thought leadership and generating leads on LinkedIn.',
    challenge: 'Innovate Solutions struggled to connect with key decision-makers on LinkedIn. Their content wasn\'t engaging, and they needed a way to translate their expertise into qualified business leads.',
    solution: 'We devised a content strategy focused on thought leadership articles, insightful case studies, and engaging video content. We optimized the profiles of their key executives and launched a targeted LinkedIn Ads campaign to reach their ideal customer profile.',
    impact: 'The strategy led to a 300% increase in profile views and a 150% growth in company page followers. More importantly, it generated a consistent stream of high-quality leads, contributing to a 20% increase in quarterly sales.',
    gallery: [
        'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
        'https://images.unsplash.com/photo-1665686306574-1ace09918530?w=800&q=80',
    ]
  },
  { 
    id: 4, 
    title: 'Fitness App Community Growth', 
    client: 'FitLife', 
    description: 'Brand identity and a web platform to streamline the grant application process for local artists.', 
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    tagline: 'Turning users into a thriving, active community.',
    challenge: 'The FitLife app had a solid user base but lacked a sense of community. Engagement was low, and they needed a way to motivate users and increase retention.',
    solution: 'We launched a private Facebook group and a branded hashtag challenge on Instagram. We created exclusive content, hosted live Q&As with trainers, and encouraged members to share their progress, fostering a supportive and highly engaged community.',
    impact: 'The initiatives grew their active community to over 100,000 members. User retention within the app increased by 35%, and the community became a key driver of word-of-mouth referrals and new subscriptions.',
    gallery: [
        'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80',
        'https://images.unsplash.com/photo-1594882645126-14020914d58d?w=800&q=80',
    ]
  },
  { 
    id: 5, 
    title: 'Non-Profit Awareness Campaign', 
    client: 'Green Future Foundation', 
    description: 'Driving awareness and donations for an environmental non-profit through a powerful social media campaign.', 
    imageUrl: 'https://images.unsplash.com/photo-1466629669310-8ddf0b0c2132?w=800&q=80',
    tagline: 'Inspiring action for a greener planet through digital storytelling.',
    challenge: 'The foundation needed to cut through the noise of online activism and translate social media engagement into tangible support and donations for their conservation projects.',
    solution: 'We developed an emotionally resonant video series for Instagram and Facebook, sharing stories from the field. A "Pledge for the Planet" campaign encouraged user-generated content, and we used targeted ads to reach potential donors.',
    impact: 'The campaign reached over 5 million people, leading to a 60% increase in online donations during the campaign period and a 200% growth in their volunteer sign-up list.',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
    ]
  },
  { 
    id: 6, 
    title: 'Podcast Audience Growth', 
    client: 'The Deep Dive Podcast', 
    description: 'Expanding the listener base for a popular tech podcast using audiograms and LinkedIn thought leadership.', 
    imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&q=80',
    tagline: 'Amplifying expert voices and growing a dedicated podcast listenership.',
    challenge: 'The podcast had a loyal but niche audience. They wanted to expand their reach to new listener segments and establish the host as a leading voice in the tech industry.',
    solution: 'We created shareable audiogram clips of key podcast moments for Instagram and X. On LinkedIn, we repurposed episodes into thought-provoking articles and posts for the host, driving traffic to the full episodes.',
    impact: 'The strategy resulted in a 75% increase in monthly downloads and a 50% growth in their subscriber base across all platforms. The host was invited to speak at three major industry conferences.',
    gallery: [
        'https://images.unsplash.com/photo-1558522195-e137d2353f85?w=800&q=80',
        'https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80',
    ]
  },
];

export const articles: Article[] = [
    {
        id: 1,
        title: "The 2024 Instagram Algorithm, Explained",
        excerpt: "Demystifying the latest changes to help you boost your reach and engagement on the platform.",
        author: "Jane Doe",
        date: "August 16, 2024",
        content: `
The Instagram algorithm in 2024 is more complex and nuanced than ever before. It's no longer just about chronological order; it's a sophisticated system designed to personalize the user experience. The main goal is to keep users on the platform longer by showing them content they're most likely to interact with.

Key factors influencing the algorithm include:
- **User Activity:** What types of content do you typically engage with? The algorithm tracks likes, comments, shares, and saves to understand your preferences.
- **Information about the Post:** This includes signals like the post's popularity (how many people are liking it and how quickly), the content itself (is it a photo or video?), and details like when it was posted and what location was tagged.
- **Information about the Poster:** The algorithm considers how interesting the person who posted is to you. This is based on how often you've interacted with their content in the past.
- **Your History of Interacting with Someone:** This helps the algorithm understand how interested you are, generally, in seeing content from a particular person.

To succeed, focus on creating high-quality, engaging content that encourages interaction. Use relevant hashtags, post consistently, and leverage features like Reels and Stories to maximize your visibility.
        `,
    },
    {
        id: 2,
        title: "Why Your Brand Needs to be on TikTok",
        excerpt: "A deep dive into the marketing power of short-form video and how to make it work for you.",
        author: "John Smith",
        date: "August 10, 2024",
        content: `
If you're still wondering whether your brand should be on TikTok, the answer is a resounding yes. TikTok is no longer just a platform for dancing teens; it's a cultural phenomenon and a powerful marketing tool for businesses of all sizes. The platform's unique algorithm has an unparalleled ability to make content go viral, offering brands an incredible opportunity for organic reach.

Here's why you should be on TikTok:
1.  **Massive and Engaged User Base:** With over a billion active users, your target audience is almost certainly on the platform.
2.  **Authenticity Wins:** TikTok users value authenticity and creativity over polished, corporate content. This allows brands to show a more human side and build genuine connections.
3.  **Trend-Driven Culture:** Participating in trends can give your brand massive exposure. It's a fantastic way to stay relevant and connect with a younger demographic.

Getting started is simple. Create a business account, start experimenting with content, and don't be afraid to have fun. The key is to be authentic, creative, and consistent.
        `,
    },
    {
        id: 3,
        title: "Building Community, Not Just Followers",
        excerpt: "Explore strategies for creating authentic connections that lead to long-term brand loyalty.",
        author: "Emily White",
        date: "August 2, 2024",
        content: `
In the world of social media, it's easy to get caught up in the vanity metric of follower count. But a large following doesn't necessarily translate to a successful brand. The real magic happens when you shift your focus from acquiring followers to building a genuine community.

A community is a group of people who are invested in your brand, who engage with your content, and who advocate for you. They are your loyal customers, your biggest fans, and your most valuable asset.

Here are some strategies for building a community:
- **Engage in Two-Way Conversations:** Don't just post and ghost. Respond to comments, answer questions, and actively participate in conversations.
- **Provide Value:** Share content that is helpful, educational, or entertaining. Give your audience a reason to follow you beyond just your products or services.
- **Encourage User-Generated Content (UGC):** Feature your customers' photos and stories. This not only provides you with authentic content but also makes your audience feel seen and appreciated.
- **Create a Space for Connection:** Consider starting a Facebook Group or Discord server where your community members can connect with each other.

By investing in community-building, you're not just growing your social media presence; you're building a sustainable brand with a loyal following that will support you for years to come.
        `,
    },
    {
        id: 4,
        title: "The Rise of AI in Content Creation",
        excerpt: "How artificial intelligence is changing the game for social media marketers, from ideation to execution.",
        author: "Alex Rivera",
        date: "July 28, 2024",
        content: `
Artificial intelligence is no longer a futuristic concept; it's a practical tool that's reshaping social media marketing. AI-powered platforms can now assist with everything from generating post ideas and writing copy to creating stunning visuals and even editing video. This allows marketing teams to scale their content production and focus more on high-level strategy.

However, the key to using AI successfully is to treat it as a collaborator, not a replacement for human creativity. The best results come from using AI to handle repetitive tasks and generate initial drafts, which are then refined with human insight, brand knowledge, and emotional intelligence. For example, use an AI tool to brainstorm ten different hooks for a video, then have your creative team select and perfect the best one.

Embracing AI doesn't mean losing your brand's authentic voice. It means empowering your team to be more efficient, creative, and data-informed than ever before.
        `,
    },
    {
        id: 5,
        title: "Beyond the Feed: Mastering Instagram Stories",
        excerpt: "Why ephemeral content is key to building an authentic brand and driving daily engagement.",
        author: "Maria Chen",
        date: "July 15, 2024",
        content: `
While a polished Instagram feed is important, your Stories are where your brand's personality can truly shine. This ephemeral, 24-hour content format offers a low-pressure way to connect with your audience on a daily basis. It's the perfect place for behind-the-scenes glimpses, interactive polls, Q&A sessions, and informal updates.

The most successful brands on Instagram Stories treat it like a conversation, not a broadcast. Use interactive stickers like polls, quizzes, and question boxes to actively involve your audience. Share user-generated content to make your followers feel like part of the brand. Use the "close friends" feature to offer exclusive content to your most loyal followers.

By leveraging the full suite of tools within Stories, you can build a more dynamic, engaging, and human presence on the platform. This daily interaction is what turns casual followers into a loyal community.
        `,
    }
];

export const testimonials: Testimonial[] = [
    {
        quote: "Nova Studio completely transformed our social media presence. Their data-driven approach and creative content have been a game-changer for our brand's growth.",
        name: "Sarah Johnson",
        title: "Marketing Director",
        company: "Aura Apparel"
    },
    {
        quote: "Working with the Nova team was a dream. They understood our vision from day one and executed a campaign that exceeded all our expectations. Our reservations have never been higher!",
        name: "Michael Chen",
        title: "Owner",
        company: "The Gilded Spoon"
    },
    {
        quote: "Their expertise in B2B marketing on LinkedIn is unmatched. We've seen a significant increase in qualified leads and a tangible impact on our sales pipeline.",
        name: "David Rodriguez",
        title: "VP of Sales",
        company: "Innovate Solutions"
    },
    {
        quote: "Nova helped us build more than just a following; they helped us build a thriving community. Our user engagement and retention have skyrocketed since we started working with them.",
        name: "Jessica Williams",
        title: "Founder & CEO",
        company: "FitLife"
    },
    {
        quote: "Nova Studio's campaign was transformative. They captured the heart of our mission and translated it into a digital movement that inspired real action and support. Their passion for our cause was evident in every post.",
        name: "Dr. Elena Vance",
        title: "Founder",
        company: "Green Future Foundation"
    },
    {
        quote: "They understood how to take our niche content and make it accessible to a broader audience without sacrificing quality. Our listener numbers have grown exponentially thanks to their smart, multi-platform strategy.",
        name: "Ben Carter",
        title: "Host & Creator",
        company: "The Deep Dive Podcast"
    }
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Olivia Chen',
    title: 'Founder & CEO',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80',
    bio: 'Olivia is the visionary behind Nova Studio, combining a decade of digital marketing experience with a passion for creative storytelling.',
    linkedinUrl: '#',
  },
  {
    id: 2,
    name: 'Ben Carter',
    title: 'Creative Director',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80',
    bio: 'Ben leads our creative team, transforming brand strategies into stunning visuals and compelling content that stops the scroll.',
    linkedinUrl: '#',
  },
  {
    id: 3,
    name: 'Aisha Khan',
    title: 'Head of Strategy',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80',
    bio: 'Aisha is the strategic mind behind our campaigns, using data-driven insights to build roadmaps for our clients\' success.',
    linkedinUrl: '#',
  },
  {
    id: 4,
    name: 'Marcus Reid',
    title: 'Community Manager',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80',
    bio: 'Marcus is the voice of our clients\' brands, fostering engagement and building loyal communities across all social platforms.',
    linkedinUrl: '#',
  },
];