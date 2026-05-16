export const users = [
  {
    id: "u1",
    username: "Priya",
    profilePic:
      "https://i.pinimg.com/736x/04/dd/db/04dddb5707eab31f86e642f46afa2125.jpg",
  },
  {
    id: "u2",
    username: "Raja",
    profilePic: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: "u3",
    username: "Arun",
    profilePic: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: "u4",
    username: "Kumar",
    profilePic: "https://i.pravatar.cc/150?img=4",
  },
  {
    id: "u5",
    username: "Vijay",
    profilePic: "https://i.pravatar.cc/150?img=5",
  },
];

export const posts = [
  {
    id: "1",
    userId: "u1",
    image:
      "https://i.pinimg.com/736x/04/dd/db/04dddb5707eab31f86e642f46afa2125.jpg",
    caption: "I like panda images. Soft, calm, and a little lazy.",
    likes: 12,
  },
  {
    id: "2",
    userId: "u2",
    image:
      "https://i.pinimg.com/736x/ed/7c/eb/ed7ceb0654c515209e473c3ee2b0cece.jpg",
    caption: "Second post. Clean lines and a quiet mood.",
    likes: 20,
  },
  {
    id: "3",
    userId: "u3",
    image:
      "https://i.pinimg.com/736x/25/13/a4/2513a4e250d72b9253077d98a0483be4.jpg",
    caption: "Enjoying the day and saving this frame for later.",
    likes: 5,
  },
  {
    id: "4",
    userId: "u4",
    image:
      "https://i.pinimg.com/1200x/1f/f4/cd/1ff4cdb4d9649a7ce308bec6878648a3.jpg",
    caption: "Nature view and a slower pace for the weekend.",
    likes: 18,
  },
  {
    id: "5",
    userId: "u5",
    image:
      "https://i.pinimg.com/1200x/83/33/99/83339974e61603dc655517fd33e9fbb8.jpg",
    caption: "Workout time and a little discipline before breakfast.",
    likes: 30,
  },
];

export const stories = [
  {
    id: "s1",
    userId: "u1",
    image: "https://i.pravatar.cc/300?img=10",
    timestamp: "2026-05-16T08:00:00Z",
  },
  {
    id: "s2",
    userId: "u2",
    image: "https://i.pravatar.cc/300?img=11",
    timestamp: "2026-05-16T09:00:00Z",
  },
  {
    id: "s3",
    userId: "u3",
    image: "https://i.pravatar.cc/300?img=12",
    timestamp: "2026-05-16T10:00:00Z",
  },
  {
    id: "s4",
    userId: "u4",
    image: "https://i.pravatar.cc/300?img=13",
    timestamp: "2026-05-16T11:00:00Z",
  },
  {
    id: "s5",
    userId: "u5",
    image: "https://i.pravatar.cc/300?img=14",
    timestamp: "2026-05-16T12:00:00Z",
  },
];

export const usersById = Object.fromEntries(users.map((user) => [user.id, user]));
