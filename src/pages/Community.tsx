import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { useCommunityStore } from '@/stores/communityStore';
import { useUserStore } from '@/stores/userStore';

export default function Community() {
  const { posts, likePost, addComment, createPost } = useCommunityStore();
  const { user, isAuthenticated } = useUserStore();
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const filteredPosts = selectedLanguage === 'all'
    ? posts
    : posts.filter(p => p.language === selectedLanguage);

  const handleCreatePost = () => {
    if (!newPostTitle || !newPostContent || !user) return;
    
    createPost({
      authorId: user.id,
      authorName: user.nickname,
      authorAvatar: user.avatar,
      language: user.learningLanguages[0] || 'en',
      category: '讨论',
      title: newPostTitle,
      content: newPostContent
    });

    setNewPostTitle('');
    setNewPostContent('');
    setShowCreatePost(false);
  };

  const handleAddComment = (postId: string) => {
    const content = commentInputs[postId];
    if (!content || !user) return;

    addComment(postId, {
      authorId: user.id,
      authorName: user.nickname,
      content
    });

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const languages = [
    { code: 'all', name: '全部' },
    { code: 'en', name: '🇬🇧 英语' },
    { code: 'ja', name: '🇯🇵 日语' },
    { code: 'ko', name: '🇰🇷 韩语' }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-display font-bold mb-4 gradient-text">
            学习社区
          </h1>
          <p className="text-xl text-white/70">
            与全球学习者交流互动
          </p>
        </motion.div>

        {/* 语言筛选和发帖按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedLanguage === lang.code
                    ? 'bg-accent text-primary font-semibold'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>

          {isAuthenticated && (
            <button
              onClick={() => setShowCreatePost(!showCreatePost)}
              className="px-6 py-2 bg-gradient-to-r from-accent to-accent-light text-primary font-semibold rounded-lg"
            >
              发帖
            </button>
          )}
        </motion.div>

        {/* 创建帖子 */}
        {showCreatePost && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="glass rounded-2xl p-6 mb-8 border border-white/10"
          >
            <input
              type="text"
              placeholder="标题"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 mb-4 focus:outline-none focus:border-accent/50"
            />
            <textarea
              placeholder="分享你的想法..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              rows={5}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 mb-4 focus:outline-none focus:border-accent/50 resize-none"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowCreatePost(false)}
                className="px-6 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleCreatePost}
                className="px-6 py-2 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-all"
              >
                发布
              </button>
            </div>
          </motion.div>
        )}

        {/* 帖子列表 */}
        <div className="space-y-6">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-2xl p-6 border border-white/10"
            >
              {/* 帖子头部 */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold">{post.authorName}</h3>
                    <span className={`px-2 py-1 rounded text-xs ${
                      post.language === 'en' ? 'bg-blue-500/20 text-blue-400' :
                      post.language === 'ja' ? 'bg-pink-500/20 text-pink-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {post.language === 'en' ? '英语' :
                       post.language === 'ja' ? '日语' : '韩语'}
                    </span>
                  </div>
                  <p className="text-sm text-white/60">
                    {new Date(post.createdAt).toLocaleDateString('zh-CN')}
                  </p>
                </div>
              </div>

              {/* 帖子内容 */}
              <h2 className="text-xl font-bold mb-3">{post.title}</h2>
              <p className="text-white/80 mb-4 leading-relaxed">{post.content}</p>

              {/* 互动按钮 */}
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <button
                  onClick={() => likePost(post.id)}
                  className="flex items-center gap-2 text-white/70 hover:text-red-400 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span>{post.likes}</span>
                </button>
                <div className="flex items-center gap-2 text-white/70">
                  <MessageCircle className="w-5 h-5" />
                  <span>{post.comments.length}</span>
                </div>
              </div>

              {/* 评论区 */}
              {post.comments.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="flex-1 bg-white/5 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{comment.authorName}</span>
                          <span className="text-xs text-white/60">
                            {new Date(comment.createdAt).toLocaleDateString('zh-CN')}
                          </span>
                        </div>
                        <p className="text-white/80 text-sm">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 添加评论 */}
              {isAuthenticated && (
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    placeholder="添加评论..."
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-accent/50"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-all"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-white/60">暂无帖子</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
