import {
  Building2,
  CreditCard,
  FileText,
  Fuel,
  Gauge,
  Layers,
  Package,
  Printer,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '../data/companyData';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
  title: string;
}

export function ProjectMockup({ type, title }: ProjectMockupProps) {
  return (
    <div
      className="rounded-xl overflow-hidden border border-white/15 bg-[#0A2246] shadow-xl select-none"
      aria-label={`${title} desktop application interface preview`}
    >
      {/* Desktop Window Titlebar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#051226] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#168BFF]/80" />
        </div>
        <span className="text-[11px] font-medium text-slate-300 truncate px-2">
          {title} — Desktop App
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#168BFF]">
          KN Tech
        </span>
      </div>

      {/* App Body */}
      <div className="grid grid-cols-12 min-h-[196px]">
        {/* Sidebar */}
        <div className="col-span-4 bg-[#071A36] border-r border-white/10 p-2.5 space-y-1.5">
          {type === 'marble' && (
            <>
              <SidebarItem icon={FileText} label="Sales & Billing" active />
              <SidebarItem icon={Users} label="Customers" />
              <SidebarItem icon={Package} label="Inventory" />
              <SidebarItem icon={Truck} label="Gate Pass" />
              <SidebarItem icon={Layers} label="Purchases & Expenses" />
            </>
          )}
          {type === 'petrol' && (
            <>
              <SidebarItem icon={Gauge} label="Meter Readings" active />
              <SidebarItem icon={Fuel} label="Fuel Sales" />
              <SidebarItem icon={FileText} label="Daily Records" />
              <SidebarItem icon={Layers} label="Summaries" />
              <SidebarItem icon={ShieldCheck} label="Activity Log" />
            </>
          )}
          {type === 'garments' && (
            <>
              <SidebarItem icon={Layers} label="Operations" active />
              <SidebarItem icon={Package} label="Stock & Catalog" />
              <SidebarItem icon={Users} label="Business Records" />
              <SidebarItem icon={FileText} label="Workflows" />
            </>
          )}
          {type === 'cheque' && (
            <>
              <SidebarItem icon={CreditCard} label="Cheque Creation" active />
              <SidebarItem icon={FileText} label="Cheque History" />
              <SidebarItem icon={Building2} label="Banks & Accounts" />
              <SidebarItem icon={Users} label="Suppliers / Parties" />
              <SidebarItem icon={Printer} label="Cheque Printing" />
            </>
          )}
        </div>

        {/* Main Workspace Preview */}
        <div className="col-span-8 p-3.5 bg-[#0E2952]/70 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-white">
                {type === 'marble' && 'Factory Operations Workspace'}
                {type === 'petrol' && 'Shift & Meter Reading Console'}
                {type === 'garments' && 'Garments Business Workspace'}
                {type === 'cheque' && 'Cheque & Bank Operations'}
              </div>
              <div className="text-[10px] text-slate-400">
                {type === 'garments'
                  ? 'Custom module layout (editable)'
                  : 'Structured offline-ready desktop workflow'}
              </div>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#168BFF]/20 border border-[#168BFF]/40 text-[10px] font-medium text-[#8EC5FF]">
              Active
            </span>
          </div>

          {/* Structural module blocks (no fake numbers) */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[#071A36]/80 border border-white/10 p-2.5 space-y-1.5">
              <div className="h-2 w-16 rounded bg-[#168BFF]/60" />
              <div className="h-1.5 w-24 rounded bg-white/15" />
              <div className="h-1.5 w-20 rounded bg-white/10" />
            </div>
            <div className="rounded-lg bg-[#071A36]/80 border border-white/10 p-2.5 space-y-1.5">
              <div className="h-2 w-14 rounded bg-emerald-400/60" />
              <div className="h-1.5 w-24 rounded bg-white/15" />
              <div className="h-1.5 w-16 rounded bg-white/10" />
            </div>
          </div>

          {/* Table skeleton */}
          <div className="rounded-lg bg-[#071A36]/85 border border-white/10 p-2.5 space-y-2">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="h-1.5 w-20 rounded bg-white/25" />
              <div className="h-1.5 w-12 rounded bg-[#168BFF]/40" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-28 rounded bg-white/15" />
                <div className="h-1.5 w-10 rounded bg-white/15" />
              </div>
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-24 rounded bg-white/10" />
                <div className="h-1.5 w-10 rounded bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium truncate ${
        active
          ? 'bg-[#1455C0] text-white'
          : 'text-slate-300/85 bg-white/[0.03]'
      }`}
    >
      <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </div>
  );
}
