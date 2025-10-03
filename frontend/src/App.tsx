import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { JoinWithName } from './components';

const socket = io('http://localhost:3000');

type Message = {
  from: string;
  message: string;
  to: string;
};

function App() {
  const [username, setUsername] = useState('');
  const [joined, setJoined] = useState(false);
  const [users, setUsers] = useState<Record<string, string>>({});
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('messages');
    if (stored) {
      setMessages(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');

    if (savedUsername) {
      socket.emit('join', savedUsername);
      setUsername(savedUsername);
      setJoined(true);
    }

    socket.on('users', (allUsers: Record<string, string>) => {
      setUsers(allUsers);
    });

    socket.on('private_message', ({ from, message, to }) => {
      setMessages((prev) => [...prev, { from, message, to }]);
    });

    return () => {
      socket.off('users');
      socket.off('private_message');
    };
  }, []);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    socket.emit('join', username);
    localStorage.setItem('username', username);
    setJoined(true);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage || !selectedUser) return;

    socket.emit('private_message', { to: selectedUser, message: newMessage });

    setMessages((prev) => [
      ...prev,
      { from: 'Me', message: newMessage, to: selectedUser },
    ]);

    setNewMessage('');
  };

  const chatHistory = selectedUser
    ? messages.filter(
        (m) =>
          (m.from === users[selectedUser] && m.to === 'Me') ||
          (m.from === 'Me' && m.to === selectedUser),
      )
    : [];

  if (!joined) {
    return (
      <JoinWithName
        handleJoin={handleJoin}
        setUsername={setUsername}
        username={username}
      />
    );
  }

  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      {/* User List */}
      <div>
        <h3>Users</h3>
        <ul>
          {Object.entries(users).map(([id, name]) => (
            <li
              key={id}
              style={{
                cursor: 'pointer',
                fontWeight: selectedUser === id ? 'bold' : 'normal',
              }}
              onClick={() => setSelectedUser(id)}
            >
              {name} {id === socket.id && '(You)'}
            </li>
          ))}
        </ul>
      </div>

      {/* Chat Box */}
      <div>
        <h3>Chat</h3>
        {selectedUser ? (
          <>
            <div
              style={{
                border: '1px solid black',
                padding: '1rem',
                width: '300px',
                height: '300px',
                overflowY: 'auto',
              }}
            >
              {chatHistory.map((msg, i) => (
                <p key={i}>
                  <b>{msg.from}: </b> {msg.message}
                </p>
              ))}
            </div>
            <form onSubmit={handleSendMessage}>
              <input
                type='text'
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder='Type message...'
              />
              <button type='submit'>Send</button>
            </form>
          </>
        ) : (
          <p>Select a user to chat</p>
        )}
      </div>
    </div>
  );
}

export default App;
