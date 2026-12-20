'use client';

import AutoSetup from '../auto/AutoSetup';

export default function OperationsSetup({workspaceId,onExit}:{workspaceId:string;onExit:()=>void}){
  return <AutoSetup workspaceId={workspaceId} category="OPERATIONS" onExit={onExit}/>;
}
