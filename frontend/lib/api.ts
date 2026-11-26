import type {Project,PredictionRequest,PredictionResponse,DistributionResponse} from './types';
const BASE=process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';
async function request<T>(path:string,options?:RequestInit):Promise<T>{
 const response=await fetch(`${BASE}${path}`,{...options,headers:{'Content-Type':'application/json',...options?.headers},cache:'no-store'});
 if(!response.ok) throw new Error(`API ${response.status}: ${await response.text()}`);
 return response.json() as Promise<T>;
}
export const api={projects:()=>request<Project[]>('/api/projects'),predict:(data:PredictionRequest)=>request<PredictionResponse>('/api/ml/predict',{method:'POST',body:JSON.stringify(data)}),distribution:()=>request<DistributionResponse>('/api/stats/distribution')};
