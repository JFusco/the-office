import type { HealthReport } from '../shared';
import { officeDate, officeTime } from '../contracts/office-time';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { mutedCopy } from '../ui';

export function Investigations({ items }: { items: HealthReport['investigations'] }) {
    if (!items?.length) return null;
    return <DrawerTopic title="Blocked work investigations" detail={items.length}>
        <section className="text-12">
            {items.map(item => <article className="my-3" key={item.id}>
                <strong>{item.subject} · {item.state}</strong>
                <p className={mutedCopy}>{item.stage} · {item.owner} · Since {officeDate(item.first)} at {officeTime(item.first)}</p>
                {item.finding && <p>{item.finding}</p>}
                <p>{item.next}</p>
                {item.nextAt && <p className={mutedCopy}>Next review {officeDate(item.nextAt)} at {officeTime(item.nextAt)}</p>}
            </article>)}
        </section>
    </DrawerTopic>;
}
