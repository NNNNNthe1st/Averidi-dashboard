'use client';

import AutoSetup from '../auto/AutoSetup';

export default function FinanceSetup({workspaceId,onExit}:{workspaceId:string;onExit:()=>void}){
  return <AutoSetup workspaceId={workspaceId} category="FINANCE" onExit={onExit}/>;
}
