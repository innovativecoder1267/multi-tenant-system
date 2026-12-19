import {Analytics} from '@/schema/totalrequest.schema'
import { NextRequest, NextResponse } from "next/server";
import { DbConnection } from "@/lib/db/database";
import { getToken } from "next-auth/jwt";
import { Workspace } from "@/schema/workspace";
export async function GET(req: NextRequest) {
    await DbConnection()
    const token=await getToken({
        req,
        secret:process.env.NEXTAUTH_SECRET
    })
    if(!token||!token.email){
        return NextResponse.json({error:"Unauthorized"},{status:401})
    }
    const userId=token._id
    const Findworkspace=await Workspace.findOne({ownerId:userId})
    if(!Findworkspace){
        return NextResponse.json({error:"Workspace not found"},{status:404})
    }
    const workspaceId=Findworkspace._id
    const analytics=await Analytics.findOne({workspaceId})
    if(!analytics){
        return NextResponse.json({totalRequests:0})
    }
    return NextResponse.json({totalRequests:analytics.totalRequests})
}