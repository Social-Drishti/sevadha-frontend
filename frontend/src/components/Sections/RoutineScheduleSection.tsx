import type { RoutineData } from '../../data/types';
import { SectionHeading } from '../UI/SectionHeading';

export function RoutineScheduleSection({ data }: { data: RoutineData }) {
  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} heading={data.heading} description={data.description} />

        <div className="mt-8 overflow-x-auto">
          <table className="w-full rounded-lg border border-[#E3E9F2]">
            <thead>
              <tr className="border-b border-[#E3E9F2]">
                <th className="font-semibold text-[#173F74] py-3 text-left">Time</th>
                <th className="font-semibold text-[#173F74] py-3 text-left">Activity</th>
                <th className="font-semibold text-[#173F74] py-3 text-left">Details</th>
                <th className="font-semibold text-[#173F74] py-3 text-left">Logged By</th>
              </tr>
            </thead>
            <tbody>
              {data.rows?.map((row) => (
                <tr key={row.time} className="border-b border-[#E3E9F2] hover:bg-[#EEF3FA]">
                  <td className="py-3 font-mono text-sm">{row.time}</td>
                  <td className="py-3">{row.activity}</td>
                  <td className="py-3">{row.details}</td>
                  <td className="py-3">{row.loggedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}