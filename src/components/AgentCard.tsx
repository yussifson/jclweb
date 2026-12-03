'use client';
import Image from 'next/image';
import { Agent } from '@/data/mockData';

export default function AgentCard({ agent, onContact }: { agent: Agent; onContact?: (agent: Agent) => void }) {
  return <article className="team-card">
    <div className="team-portrait"><Image src={agent.image} alt={agent.name} fill sizes="(max-width: 639px) 85vw, (max-width: 1023px) 42vw, 300px" /></div>
    <header className="team-identity"><h3>{agent.name}</h3><p className="team-role">{agent.role}</p></header>
    {onContact && <button type="button" className="team-contact" onClick={() => onContact(agent)}>Discuss your project</button>}
  </article>;
}
