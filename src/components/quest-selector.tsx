'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Quest } from '@/lib/Models';
import type { Tech } from '@/lib/Models';

type Props = {
        selected: Array<Tech>;
        quests: Array<Quest>;
};

export function QuestSelector({ selected, quests }: Props) {
        const selectedIds = new Set(quests.map(quest => quest.uuid));
        const setSelectedIds = (ids: Set<string>) => {};

        function toggleQuest(uuid: string) {
                // TODO
                // setSelectedIds(current => {
                //         const next = new Set(current);
                //         if (next.has(uuid)) next.delete(uuid);
                //         else next.add(uuid);
                //         return next;
                // });
        }

        if (quests.length === 0) {
                return (
                        <p className='mt-6 text-gray-600'>
                                No quests available for your selected tech.
                        </p>
                );
        }

        return (
                <section className='mt-8 w-full'>
                        <h2 className='mb-4 text-2xl font-semibold'>
                                Choose a quest
                        </h2>

                        <ul className='grid gap-5 sm:grid-cols-2'>
                                {quests.map(quest => (
                                        <li key={quest.uuid}>
                                                <Link
                                                        href={`/quests/${quest.slug}`}
                                                        className='group relative block h-64 overflow-hidden rounded-2xl bg-gray-800 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-600'
                                                        style={{
                                                                backgroundImage: `url("/quest-images/${quest.slug}.jpg")`
                                                        }}
                                                >
                                                        {/* Dark overlay keeps the text readable over the image. */}
                                                        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition group-hover:from-black/90' />

                                                        <div className='absolute inset-x-0 bottom-0 p-5 text-white'>
                                                                <h3 className='text-xl font-bold'>
                                                                        {
                                                                                quest.name
                                                                        }
                                                                </h3>
                                                                <p className='mt-2 text-sm text-white/80'>
                                                                        Explore
                                                                        this
                                                                        quest
                                                                </p>
                                                                <span className='mt-4 inline-block text-sm font-semibold'>
                                                                        View
                                                                        quest →
                                                                </span>
                                                        </div>
                                                </Link>
                                        </li>
                                ))}
                        </ul>
                </section>
        );
}
