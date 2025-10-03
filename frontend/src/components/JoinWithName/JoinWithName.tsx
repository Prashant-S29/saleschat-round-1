import React, { type FormEvent } from 'react';

interface JoinWithNameProps {
  handleJoin: (e: FormEvent) => void;
  username: string;
  setUsername: React.Dispatch<React.SetStateAction<string>>;
}

export const JoinWithName: React.FC<JoinWithNameProps> = ({
  handleJoin,
  setUsername,
  username,
}) => {
  return (
    <div>
      <h2>Join Chat</h2>
      <form onSubmit={handleJoin}>
        <input
          type='text'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder='Enter username'
        />
        <button type='submit'>Join</button>
      </form>
    </div>
  );
};
