import { DescribeInstancesCommand } from "@aws-sdk/client-ec2";
import {ec2Client} from "./../../../lib/aws"


 export async function GET(){
    try {
    const command = new DescribeInstancesCommand({});
    const response = await ec2Client.send(command);
    console.log("Response is ",response.Reservations[0].Instances[0].InstanceId);
    return new Response(JSON.stringify(response), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to fetch data" }), { status: 500 });
  }
 }