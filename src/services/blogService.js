
const STORAGE_KEY = 'blog_data';

// Initial dummy data to populate if storage is empty
const INITIAL_DATA = [
  {
    id: '1',
    title: 'The Future of Web Development',
    excerpt: 'Explore the latest trends in React, AI, and edge computing that are shaping the future.',
    content: 'Web development is evolving rapidly. With the rise of AI-driven coding assistants, server components in React, and the push for better performance via edge computing, the landscape is changing... (Full content would go here)',
    author: 'Alex Dev',
    category: 'Tech',
    date: '2024-05-15',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    likes: 12,
    comments: [
      { id: 'c1', author: 'Lina', text: 'Great overview — very actionable!', date: '2024-06-01' }
    ]
  },
  {
    id: '2',
    title: 'Minimalism in Graphic Design',
    excerpt: 'Why less is more: A deep dive into modern minimalist design principles.',
    content: 'Minimalism isn’t just about using less color or text; it’s about stripping away the unnecessary to let the essential shine... (Full content would go here)',
    author: 'Sarah Design',
    category: 'Lifestyle',
    date: '2024-05-12',
    image: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=800&q=80',
    likes: 8,
    comments: []
  },
  {
    id: '3',
    title: 'Learning to Code: A Journey',
    excerpt: 'Tips and tricks for staying motivated when learning a new programming language.',
    content: 'The journey of learning to code is filled with highs and lows. From the first "Hello World" to the frustration of debugging... (Full content would go here)',
    author: 'Mike Coder',
    category: 'Education',
    date: '2024-05-10',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    likes: 3,
    comments: []
  },
  {
    id: '4',
    title: 'Healthy Habits for Remote Workers',
    excerpt: 'Maintaining physical and mental health while working from home.',
    content: 'Remote work offers freedom but can lead to sedentary habits. Here are 5 tips to stay healthy... (Full content would go here)',
    author: 'Emily Life',
    category: 'Lifestyle',
    date: '2024-05-08',
    image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=800&q=80',
    likes: 6,
    comments: []
  },
  {
    id: '5',
    title: 'Small Productivity Hacks That Work',
    excerpt: 'Tiny changes that make big differences in your day-to-day productivity.',
    content: 'Small habits compound. Here are a few lightweight productivity hacks that anyone can adopt... (Full content would go here)',
    author: 'Ayushi',
    category: 'Life Hacks',
    date: '2025-01-10',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80',
    likes: 21,
    comments: [
      { id: 'c2', author: 'Nina', text: 'These helped me a lot, thanks Ayushi!', date: '2025-01-11' }
    ]
  },
  {
    id: '6',
    title: 'Mindful Mornings',
    excerpt: 'A gentle morning routine to start your day with clarity and focus.',
    content: 'Your morning routine sets the tone for the whole day. Here is a simple ritual that prioritizes calm... (Full content would go here)',
    author: 'Ayushi',
    category: 'Wellness',
    date: '2025-01-12',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=900&q=80',
    likes: 9,
    comments: []
  }
];

export const getBlogs = () => {
  const blogs = localStorage.getItem(STORAGE_KEY);
  if (!blogs) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  return JSON.parse(blogs);
};

export const getBlogById = (id) => {
  const blogs = getBlogs();
  return blogs.find(blog => blog.id === id);
};

export const saveBlog = (blog) => {
  const blogs = getBlogs();
  if (blog.id) {
    // Update existing
    const index = blogs.findIndex(b => b.id === blog.id);
    if (index !== -1) {
      blogs[index] = { ...blogs[index], ...blog };
    }
  } else {
    // Create new
    blog.id = Date.now().toString();
    blog.date = new Date().toISOString().split('T')[0];
    blogs.unshift(blog);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
};

export const deleteBlog = (id) => {
  const blogs = getBlogs();
  const filteredBlogs = blogs.filter(blog => blog.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredBlogs));
};

// Increment likes for a blog and persist
export const addLike = (id) => {
  const blogs = getBlogs();
  const index = blogs.findIndex(b => b.id === id);
  if (index === -1) return null;
  blogs[index].likes = (blogs[index].likes || 0) + 1;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return blogs[index].likes;
};

// Add a comment to a blog; comment = { author, text }
export const addComment = (id, comment) => {
  const blogs = getBlogs();
  const index = blogs.findIndex(b => b.id === id);
  if (index === -1) return null;
  const c = { id: Date.now().toString(), date: new Date().toISOString().split('T')[0], ...comment };
  blogs[index].comments = blogs[index].comments || [];
  blogs[index].comments.push(c);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return c;
};
