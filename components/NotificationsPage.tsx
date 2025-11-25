
import React, { useState, useEffect } from 'react';
import { 
  Bell, Mail, Info, AlertTriangle, Check, Search, Filter, 
  Send, Paperclip, MoreVertical, Trash2, ArrowLeft, Circle
} from 'lucide-react';
import { Notification, MessageThread, Message, NotificationType } from '../types';
import { NOTIFICATIONS_MOCK, MESSAGE_THREADS_MOCK } from '../mocks/notificationsData';

export const NotificationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Announcement' | 'Message' | 'System'>('All');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  
  // Mobile View State
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setNotifications(NOTIFICATIONS_MOCK);
      setThreads(MESSAGE_THREADS_MOCK);
    }, 500);
  }, []);

  const filteredNotifications = notifications.filter(n => activeTab === 'All' || n.type === activeTab);
  
  const getIconForType = (type: NotificationType) => {
    switch (type) {
      case 'Announcement': return <Info size={16} className="text-blue-500" />;
      case 'System': return <Bell size={16} className="text-orange-500" />;
      case 'Message': return <Mail size={16} className="text-purple-500" />;
      default: return <Bell size={16} />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isUnread: false } : n));
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.type === 'Message' && notification.threadId) {
      setSelectedThreadId(notification.threadId);
      setShowDetail(true);
      setActiveTab('Message'); // Switch tab context if needed
    } else {
      // For other types, we might just expand it or navigate (logic simpler here)
    }
  };

  const handleThreadClick = (threadId: string) => {
    setSelectedThreadId(threadId);
    setShowDetail(true);
    // Mark thread as read
    setThreads(prev => prev.map(t => t.id === threadId ? { ...t, unreadCount: 0 } : t));
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedThreadId) return;
    
    // Optimistic Update
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      senderId: 'u1', // current user
      senderName: 'Rahul Sharma',
      senderAvatar: 'https://picsum.photos/100/100?random=50',
      text: replyText,
      timestamp: 'Just now'
    };

    setThreads(prev => prev.map(t => 
      t.id === selectedThreadId 
        ? { ...t, messages: [...t.messages, newMsg], lastMessage: replyText, updatedAt: 'Just now' } 
        : t
    ));
    
    setReplyText('');
    // Mock API Call: POST /api/messages
  };

  const selectedThread = threads.find(t => t.id === selectedThreadId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)]">
      <div className="flex h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Left Column: List */}
        <div className={`w-full md:w-1/3 lg:w-1/4 border-r border-slate-200 flex flex-col ${showDetail ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Inbox</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {['All', 'Announcement', 'Message', 'System'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                    activeTab === tab 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'Message' ? (
              // Message Threads List
              <div className="divide-y divide-slate-50">
                {threads.map(thread => (
                  <div 
                    key={thread.id} 
                    onClick={() => handleThreadClick(thread.id)}
                    className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${selectedThreadId === thread.id ? 'bg-orange-50' : ''}`}
                  >
                    <div className="flex gap-3">
                      <img src={thread.participantAvatar} alt={thread.participantName} className="w-10 h-10 rounded-full" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className={`text-sm truncate ${thread.unreadCount > 0 ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                            {thread.participantName}
                          </h4>
                          <span className="text-xs text-slate-400">{thread.updatedAt}</span>
                        </div>
                        <p className={`text-xs truncate ${thread.unreadCount > 0 ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>
                          {thread.lastMessage}
                        </p>
                      </div>
                      {thread.unreadCount > 0 && (
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Notifications List
              <div className="divide-y divide-slate-50">
                {filteredNotifications.map(notif => (
                  <div 
                    key={notif.id} 
                    onClick={() => handleNotificationClick(notif)}
                    className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${notif.isUnread ? 'bg-slate-50' : ''}`}
                  >
                    <div className="flex gap-3">
                      <div className={`mt-1 p-1.5 rounded-full h-fit ${
                        notif.type === 'Announcement' ? 'bg-blue-100' : notif.type === 'System' ? 'bg-orange-100' : 'bg-purple-100'
                      }`}>
                        {getIconForType(notif.type)}
                      </div>
                      <div className="flex-1">
                         <div className="flex justify-between items-start mb-1">
                            <h4 className={`text-sm ${notif.isUnread ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                               {notif.title}
                            </h4>
                            {notif.isUnread && <span className="w-2 h-2 bg-orange-500 rounded-full"></span>}
                         </div>
                         <p className="text-xs text-slate-500 line-clamp-2 mb-2">{notif.text}</p>
                         <span className="text-[10px] text-slate-400 font-medium">{notif.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredNotifications.length === 0 && (
                   <div className="p-8 text-center text-slate-400 text-sm">No notifications found.</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Detail / Thread */}
        <div className={`flex-1 flex-col bg-slate-50 ${showDetail ? 'flex' : 'hidden md:flex'}`}>
          {selectedThreadId && selectedThread ? (
            <>
              {/* Thread Header */}
              <div className="p-4 bg-white border-b border-slate-200 flex justify-between items-center shadow-sm">
                 <div className="flex items-center gap-3">
                    <button onClick={() => setShowDetail(false)} className="md:hidden text-slate-500">
                       <ArrowLeft size={20} />
                    </button>
                    <img src={selectedThread.participantAvatar} className="w-10 h-10 rounded-full" />
                    <div>
                       <h3 className="font-bold text-slate-900">{selectedThread.participantName}</h3>
                       <div className="flex items-center gap-1 text-xs text-green-600">
                          <Circle size={6} fill="currentColor" /> Online
                       </div>
                    </div>
                 </div>
                 <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={20} /></button>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                 {selectedThread.messages.map(msg => {
                    const isMe = msg.senderId === 'u1';
                    return (
                       <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          {!isMe && <img src={msg.senderAvatar} className="w-8 h-8 rounded-full mr-2 self-end mb-1" />}
                          <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                             <div className={`p-3 rounded-2xl text-sm ${
                                isMe 
                                ? 'bg-orange-600 text-white rounded-br-none' 
                                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                             }`}>
                                {msg.text}
                             </div>
                             <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
                          </div>
                       </div>
                    );
                 })}
              </div>

              {/* Reply Composer */}
              <div className="p-4 bg-white border-t border-slate-200">
                 <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2">
                    <button className="text-slate-400 hover:text-slate-600"><Paperclip size={20}/></button>
                    <input 
                       type="text" 
                       value={replyText}
                       onChange={e => setReplyText(e.target.value)}
                       onKeyDown={e => e.key === 'Enter' && handleSendReply()}
                       placeholder="Type a message..."
                       className="flex-1 bg-transparent border-none outline-none text-sm py-2"
                    />
                    <button 
                       onClick={handleSendReply} 
                       disabled={!replyText.trim()}
                       className="text-orange-600 hover:text-orange-700 disabled:opacity-50"
                    >
                       <Send size={20} />
                    </button>
                 </div>
              </div>
            </>
          ) : (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                   <Mail size={32} className="text-slate-400" />
                </div>
                <p>Select a conversation or notification to view details</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
