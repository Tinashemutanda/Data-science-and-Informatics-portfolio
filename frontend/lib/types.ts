export type Project={id:number;slug:string;title:string;summary:string;methods:string[];repository_url:string|null;demo_url:string|null;published:boolean};
export type PredictionRequest={sepal_length:number;sepal_width:number;petal_length:number;petal_width:number};
export type PredictionResponse={class_name:string;probabilities:Record<string,number>;model_version:string;source:string};
export type DistributionResponse={bins:number[];counts:number[];mean:number;std:number;n:number};
