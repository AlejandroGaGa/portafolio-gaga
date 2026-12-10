'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { ArchGameCopy } from '@/content/arch-game';
import type { ArchConfig } from '@/features/arch-game/arch-game-logic';

interface Node {
  readonly icon: string;
  readonly label: string;
  readonly count?: number;
}

/**
 * Dibujo de la infraestructura ganadora: capas de arriba a abajo con flechas animadas.
 */
export function ArchPainting({
  config,
  copy,
}: {
  readonly config: ArchConfig;
  readonly copy: ArchGameCopy;
}): ReactNode {
  const l = copy.layers;
  const pick = (
    layer: readonly [string, ...(readonly [string, string])[]],
    index: number,
  ): string => (layer[index] as readonly [string, string])[0];
  const edgeIndex = { none: 1, cloudflare: 2, cloudfront: 3 }[config.edge];
  const secIndex = { none: 1, awsWaf: 2, cloudflareWaf: 3 }[config.security];
  const computeIndex = { containers: 1, spot: 2, lambda: 3 }[config.compute];
  const dbIndex = { small: 1, medium: 2, large: 3 }[config.database];
  const queueIndex = { none: 1, sqs: 2, kafka: 3 }[config.queue];

  const rows: (readonly Node[])[] = [
    [{ icon: '👥', label: copy.users }],
    ...(config.edge === 'none' ? [] : [[{ icon: '🌐', label: pick(l.edge, edgeIndex) }]]),
    [{ icon: '🛡️', label: pick(l.security, secIndex) }],
    ...(config.balancer ? [[{ icon: '⚖️', label: l.balancer[0] }]] : []),
    [
      config.compute === 'lambda'
        ? { icon: 'λ', label: pick(l.compute, computeIndex) }
        : {
            icon: config.compute === 'spot' ? '⚡' : '📦',
            label: pick(l.compute, computeIndex),
            count: config.instances,
          },
      { icon: '📨', label: pick(l.queue, queueIndex) },
    ],
    ...(config.cache ? [[{ icon: '⚡', label: l.cache[0] }]] : []),
    [
      { icon: '🗄️', label: `${l.database[0]} · ${pick(l.database, dbIndex)}` },
      ...(config.replica ? [{ icon: '🪞', label: l.replica[0] }] : []),
    ],
  ];

  return (
    <div className="rounded-3xl bg-[#141210] p-6 text-[#f4efe6] sm:p-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#c8aa7f] uppercase">
        {copy.paintingTitle}
      </p>
      <ol className="mt-6 flex flex-col items-center">
        {rows.map((row, index) => (
          <motion.li
            key={row.map((node) => node.label).join('-')}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * index, type: 'spring', stiffness: 220, damping: 20 }}
            className="flex flex-col items-center"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="my-1 h-6 w-px bg-gradient-to-b from-[#c8aa7f]/20 to-[#c8aa7f]"
              />
            )}
            <div className="flex flex-wrap justify-center gap-2">
              {row.map((node) => (
                <span
                  key={node.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm font-medium"
                >
                  <span aria-hidden="true" className="text-base">
                    {node.icon}
                  </span>
                  {node.label}
                  {node.count !== undefined && (
                    <span className="rounded-md bg-[#c8aa7f] px-1.5 text-xs font-semibold text-[#141210]">
                      ×{node.count}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
