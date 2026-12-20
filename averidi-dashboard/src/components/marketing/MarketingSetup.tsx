'use client';

import AutoSetup from '../auto/AutoSetup';

export default function MarketingSetup({workspaceId,onExit}:{workspaceId:string;onExit:()=>void}){
  return <AutoSetup workspaceId={workspaceId} category="MARKETING" onExit={onExit}/>;
}
