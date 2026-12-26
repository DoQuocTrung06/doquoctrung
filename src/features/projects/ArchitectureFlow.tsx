import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { EASE_SMOOTH } from '../../shared/Motion'

interface ArchitectureFlowProps {
  nodes: string[]
}

export function ArchitectureFlow({ nodes }: ArchitectureFlowProps) {
  return (
    <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto p-3 sm:p-4 rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
      {nodes.map((node, index) => (
        <motion.div
          key={node}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, delay: index * 0.055, ease: EASE_SMOOTH }}
          className="inline-flex items-center gap-1.5 shrink-0"
        >
          <span className="font-mono text-[12px] font-medium text-[#1D1D1F] whitespace-nowrap px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.03)]">
            {node}
          </span>
          {index < nodes.length - 1 && (
            <ArrowRight className="w-3.5 h-3.5 text-[#0F4C81] shrink-0" aria-hidden="true" />
          )}
        </motion.div>
      ))}
    </div>
  )
}
