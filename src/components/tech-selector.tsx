'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { saveTech } from '@/app/actions';
import type { Tech } from '@/lib/tech';

type Props = {
        selected: Array<Tech>;
        items: Array<Tech>;
};

export function TechSelector({ items, selected }: Props) {
        const [checkedSlugs, setCheckedSlugs] = useState(
                () => new Set(selected.map(lang => lang.slug))
        );
        const [isPending, startTransition] = useTransition();

        // Handle checkbox changes
        function handleChange(slug: string, checked: boolean) {
                const next = new Set(checkedSlugs);

                if (checked) {
                        next.add(slug);
                } else {
                        next.delete(slug);
                }

                setCheckedSlugs(next);

                startTransition(async () => {
                        try {
                                await saveTech(Array.from(next));
                        } catch (error) {
                                console.error('Could not save tech:', error);
                        }
                });
        }

        function handleChangeOld(slug: string, checked: boolean) {
                // Update the UI immediately.
                setCheckedSlugs(current => {
                        const next = new Set(current);
                        if (checked) next.add(slug);
                        else next.delete(slug);
                        return next;
                });

                // Save the new selection on the server.
                startTransition(async () => {
                        try {
                                await saveTech(
                                        Array.from(
                                                new Set([
                                                        ...checkedSlugs,
                                                        ...(checked
                                                                ? [slug]
                                                                : [])
                                                ]).values()
                                        )
                                );
                        } catch (error) {
                                console.error('Could not save tech:', error);
                        }
                });
        }

        return (
                <div className='flex flex-wrap gap-4'>
                        {items.map(lang => {
                                const isSelected = checkedSlugs.has(lang.slug);

                                return (
                                        <label
                                                key={lang.slug}
                                                className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 transition ${isSelected ? 'border-green-500 bg-green-200' : 'border-gray-300 hover:bg-green-50'} ${isPending ? 'opacity-70' : ''}`}
                                        >
                                                <input
                                                        type='checkbox'
                                                        name='languages'
                                                        value={lang.slug}
                                                        checked={isSelected}
                                                        onChange={event =>
                                                                handleChange(
                                                                        lang.slug,
                                                                        event
                                                                                .currentTarget
                                                                                .checked
                                                                )
                                                        }
                                                        className='sr-only'
                                                />
                                                <Image
                                                        src={`/icons/${lang.slug}.svg`}
                                                        alt=''
                                                        aria-hidden='true'
                                                        height={20}
                                                        width={20}
                                                />
                                                <span>{lang.name}</span>
                                        </label>
                                );
                        })}
                </div>
        );
}
