'use client';

import { useState } from 'react';
import { Server, Play } from 'lucide-react';

interface ServerData {
    name: string;
    url: string;
}

interface VideoPlayerProps {
    servers: ServerData[];
}

export default function VideoPlayer({ servers }: VideoPlayerProps) {
    const [currentServer, setCurrentServer] = useState<ServerData | null>(
        servers.length > 0 ? servers[0] : null
    );

    if (!currentServer) {
        return (
            <div className="aspect-video bg-black rounded-xl flex items-center justify-center text-white border border-border">
                <div className="text-center">
                    <Play size={48} className="mx-auto mb-4 text-primary opacity-50" />
                    <p>Không có video để hiển thị.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Player Display */}
            <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-border relative">
                <iframe
                    src={currentServer.url}
                    className="w-full h-full"
                    allowFullScreen
                    frameBorder="0"
                    scrolling="no"
                    allow="autoplay; encrypted-media"
                ></iframe>
            </div>

            {/* Server Selection */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-bold border border-border text-foreground">
                    <Server size={16} className="text-primary" />
                    <span>Server:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {servers.map((server) => (
                        <button
                            key={server.name}
                            onClick={() => setCurrentServer(server)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300 border ${currentServer.name === server.name
                                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105'
                                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border hover:border-primary/50'
                                }`}
                        >
                            {server.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
