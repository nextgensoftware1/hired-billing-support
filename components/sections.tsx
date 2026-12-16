import Link from "next/link";
import { SoftwareStrip as BaseSoftwareStrip, Steps as BaseSteps, Related as BaseRelated } from "@/components/dental/sections";
export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) { return <nav className="wrap crumbs" aria-label="Breadcrumb"><ol>{trail.map((x,i)=><li key={`${x.name}-${i}`}>{x.href ? <Link href={x.href}>{x.name}</Link> : <span aria-current="page">{x.name}</span>}</li>)}</ol></nav>; }
export function Related(props: any) { return <BaseRelated heading={props.heading} links={props.links}/>; }
export function SoftwareStrip(props: any) { return <BaseSoftwareStrip {...props}/>; }
export function Steps(props: any) { return <BaseSteps {...props}/>; }
