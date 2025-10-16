

export interface IUser {
    name: string
    surname: string
    login: string
    password: string;

}
export interface IQuiz {
    id: number
    name: string
    description: string
    questions:IQuestions[]
    
}
export interface IQuestions {
    id:number
    text:string
    correct: any
    answers:IAnswers[]
}
export interface IAnswers {
    id:number
    text:string
    correct:number

}
export interface IRes {
    AllScore:number
    TrueScore:number
}
