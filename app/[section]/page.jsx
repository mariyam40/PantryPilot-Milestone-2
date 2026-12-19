import { notFound } from "next/navigation";
import Workspace from "../../components/Workspace";
export default async function Section({params}) {
 const {section}=await params;
 if(!["pantry","planner","discover","shopping"].includes(section)) notFound();
 return <Workspace section={section}/>;
}
