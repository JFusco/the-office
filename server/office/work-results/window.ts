import {hash, type Coverage} from './contract';
export function windowFor(project:string, repository:string, now:number) {

    const coverage:Coverage={limited:false,incomplete:false,excluded:0,reasons:[],github:'unavailable'};
    function take<T>(records: readonly T[] | undefined, cap=10000): readonly T[] {
        if(!Array.isArray(records)) {coverage.incomplete=true;return [];}
        const size=Math.min(records.length,cap);
        if(size<records.length)coverage.limited=true;

        return records.slice(0,size);
    }
    function invalid(){coverage.incomplete=true;coverage.excluded++;return undefined;}
    function date(input:unknown,age=90*86400000) {
        if(typeof input!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(input))return;
        const value=Date.parse(input);
        if(!Number.isFinite(value)||value>now||value<now-age)return;
        const iso=new Date(value).toISOString();
        if(iso!==input&&iso.replace('.000Z','Z')!==input)return;
        return iso;
    }
    function index<T extends {id:string}>(rows: readonly T[] | undefined) {
        const map=new Map<string,T|null>(), included=take(rows);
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
