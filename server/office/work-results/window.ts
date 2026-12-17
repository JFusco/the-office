import {hash, type Coverage} from './contract';
import {instant} from './chronology';
export function windowFor(project:string, repository:string, now:number) {

    const coverage:Coverage={limited:false,incomplete:false,excluded:0,reasons:[],github:'unavailable'};
    function take<T>(records: readonly T[] | undefined, cap=10000): readonly T[] {
        if(!Array.isArray(records)) {coverage.incomplete=true;return [];}
        const size=Math.min(records.length,cap);
        if(size<records.length)coverage.limited=true;

        return records.slice(0,size);
    }
    function invalid(count=1){coverage.incomplete=true;coverage.excluded+=count;return undefined;}
    function date(input:unknown,age=90*86400000) {
        return instant(input,now,age);
    }
    function index<T extends {id:string}>(rows: readonly T[] | undefined, parentsComplete=true) {
        const map=new Map<string,T|null>();
        if(!parentsComplete){invalid(rows?.length??0);return map;}
        const included=take(rows);
        if(rows?.length!==included.length){coverage.incomplete=true;return map;}
        for(const row of included) {
            if(!row?.id||typeof row.id!=='string'||row.id.length>256){invalid();continue;}
            if(map.has(row.id)){map.set(row.id,null);invalid();}
            else map.set(row.id,row);
        }
        return map;
    }
    return {project,repository,coverage,take,index,date,invalid,ref:(kind:string,key:string)=>hash(1,project,repository,kind,key)};
}
export type ResultsWindow=ReturnType<typeof windowFor>;
