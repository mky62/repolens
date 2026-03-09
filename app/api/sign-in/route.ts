// import { NextResponse } from "next/server"
// import {signinSchema} from '@/lib/schemas'
// import { prisma } from "@/lib/prisma"
// import argon2 from "argon2"


// export async function POST(req: Request) {

//     // const body = await req.json()

//     const parsed = signinSchema.safeParse(body)

//     if(!parsed.success) {

//         return NextResponse.json({ error: "Invalid input" }, { status: 400 })
//     }

//     const { stagename , gitusername, password } = parsed.data

//     const passwordHash = await argon2.hash(password)

//     const user = await prisma.user.create({
//         data: {
//             stagename,
//             ghusername: gitusername
//             password: passwordHash
//         }
//     })



//     const session = await prisma.session.create

    
// }

