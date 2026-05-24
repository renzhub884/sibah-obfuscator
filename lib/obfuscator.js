/**
 * Sibah Obfuscator V1.0
 * Compatible: Delta Executor
 */
function encodeLuraphBase85(text) {
  const buffer = Buffer.from(text, "utf-8")
  let padding = 4 - (buffer.length % 4)
  if (padding === 4) padding = 0
  const paddedBuffer = Buffer.concat([buffer, Buffer.alloc(padding, 0)])
  let output = ""
  for (let i = 0; i < paddedBuffer.length; i += 4) {
    let v =
      paddedBuffer[i] * 16777216 +
      paddedBuffer[i + 1] * 65536 +
      paddedBuffer[i + 2] * 256 +
      paddedBuffer[i + 3]
    const c5 = (v % 85) + 33; v = Math.floor(v / 85)
    const c4 = (v % 85) + 33; v = Math.floor(v / 85)
    const c3 = (v % 85) + 33; v = Math.floor(v / 85)
    const c2 = (v % 85) + 33; v = Math.floor(v / 85)
    const c1 = (v % 85) + 33
    const chunk = String.fromCharCode(c1, c2, c3, c4, c5)
    output += chunk === "!!!!!" ? "z" : chunk
  }
  return output
}
function randVar() {
  const chars = "abcdefghijklmnopqrstuvwxyz"
  const len = 6 + Math.floor(Math.random() * 5)
  let name = "_"
  for (let i = 0; i < len; i++) name += chars[Math.floor(Math.random() * chars.length)]
  return name
}
export function obfuscate(code) {
  const encodedData = encodeLuraphBase85(code)
  const vAnti   = randVar()
  const vX      = randVar()
  const vY      = randVar()
  const vL      = randVar()
  const vS      = randVar()
  const vB      = randVar()
  const vD      = randVar()
  const vR      = randVar()
  const vOk1    = randVar()
  const vOk2    = randVar()
  const vOk3    = randVar()
  const vOk4    = randVar()
  const vOk5    = randVar()
  const vOk6    = randVar()
  const vOk7    = randVar()
  const vOk8    = randVar()
  const vOk9    = randVar()
  const vRawG   = randVar()
  const vOkDi   = randVar()
  const vDi     = randVar()
  const vErr    = randVar()
  const vLine   = randVar()
  const vSb     = randVar()
  const vSchar  = randVar()
  const vTins   = randVar()
  const vMfloor = randVar()

  const loader =
    "--[[ Protected by Sibah V1.0 | sibah-obfuscator.vercel.app ]] " +
    `local ${vAnti}=function() while true do end end ` +

    `local ${vX}=math.floor(1.9) ` +
    `local ${vY}=math.floor(2.1) ` +
    `if ${vX}*${vX}==${vY} then while true do end end ` +
    `if ${vX}+${vX}==${vY}+${vY} then while true do end end ` +
    `if (${vX}^2)==(${vY}^2) then while true do end end ` +
    `if ${vX}*${vY}==${vY}*${vY} then while true do end end ` +
    `if (${vX}+${vY})*${vX}==(${vY}+1)*${vY} then while true do end end ` +

    `local _origPcall=pcall ` +
    `local _origError=error ` +
    `local _origType=type ` +
    `local _origTostring=tostring ` +
    `local _hookCheck=pcall(function() ` +
    `if _origPcall~=pcall then error() end ` +
    `if _origError~=error then error() end ` +
    `if _origType~=type then error() end ` +
    `if _origTostring~=tostring then error() end ` +
    `if tostring(pcall)~=tostring(_origPcall) then error() end ` +
    `end) ` +
    `if not _hookCheck then ${vAnti}() end ` +

    `local _debugCheck=pcall(function() ` +
    `if debug and debug.sethook then ` +
    `local _h,_hm,_hc=debug.gethook() ` +
    `if _h~=nil then error() end ` +
    `end ` +
    `end) ` +
    `if not _debugCheck then ${vAnti}() end ` +

    // VM CHECK 1: loadstring harus C function
    `local ${vL}=loadstring or load ` +
    `if not ${vL} then ${vAnti}() end ` +
    `local ${vOkDi},${vDi}=pcall(function() return debug and debug.getinfo and debug.getinfo(${vL}) end) ` +
    `if ${vOkDi} and ${vDi} and type(${vDi})=='table' and ${vDi}.what~=nil and ${vDi}.what~='C' then ${vAnti}() end ` +

    // VM CHECK 2: math.floor harus C function
    `local ${vOk6}=pcall(function() ` +
    `local _i=debug and debug.getinfo and debug.getinfo(math.floor) ` +
    `if _i and type(_i)=='table' and _i.what~='C' then error() end ` +
    `end) ` +
    `if not ${vOk6} then ${vAnti}() end ` +

    // VM CHECK 3: string.byte harus C function
    `local ${vOk7}=pcall(function() ` +
    `local _i=debug and debug.getinfo and debug.getinfo(string.byte) ` +
    `if _i and type(_i)=='table' and _i.what~='C' then error() end ` +
    `end) ` +
    `if not ${vOk7} then ${vAnti}() end ` +

    // VM CHECK 4: table.insert harus C function
    `local ${vOk8}=pcall(function() ` +
    `local _i=debug and debug.getinfo and debug.getinfo(table.insert) ` +
    `if _i and type(_i)=='table' and _i.what~='C' then error() end ` +
    `end) ` +
    `if not ${vOk8} then ${vAnti}() end ` +

    // VM CHECK 5: pcall harus C function
    `local ${vOk9}=pcall(function() ` +
    `local _i=debug and debug.getinfo and debug.getinfo(pcall) ` +
    `if _i and type(_i)=='table' and _i.what~='C' then error() end ` +
    `end) ` +
    `if not ${vOk9} then ${vAnti}() end ` +

    // VM CHECK 6: cek line number behavior (anti decompiler)
    `local _,${vErr}=pcall(function() return ${vL}('\\n\\nerror(1)')() end) ` +
    `local ${vLine}=${vErr} and tostring(${vErr}):match(':(%d+):') ` +
    `if not ${vLine} or tonumber(${vLine})~=3 then ${vAnti}() end ` +

    // VM CHECK 7: typeof harus ada (Roblox only)
    `if typeof==nil then ${vAnti}() end ` +

    // VM CHECK 8: Instance.new harus ada
    `if Instance==nil or Instance.new==nil then ${vAnti}() end ` 
    
    `local _gmCheck=pcall(function() ` +
    `if typeof(game)~='Instance' then error() end ` +
    `if not game:IsA('DataModel') then error() end ` +
    `end) ` +
    `if not _gmCheck then ${vAnti}() end ` +

    `local ${vOk1}=pcall(function() ` +
    `local a=game:GetService('AnimationClipProvider') ` +
    `if a==nil then error() end ` +
    `local b=a:GetMemStats() ` +
    `if type(b)~='table' then error() end ` +
    `local c,d=0,0 ` +
    `for e,f in pairs(b) do ` +
    `if type(e)=='string' then c=c+1 end ` +
    `if type(f)=='number' then d=d+1 end ` +
    `end ` +
    `if c==0 or d==0 or c~=d then error() end ` +
    `local g=game:GetService('Players') ` +
    `local h=g:GetCharacterAppearanceInfoAsync(1) ` +
    `if type(h)~='table' or type(h.assets)~='table' or type(h.bodyColors)~='table' or type(h.scales)~='table' then error() end ` +
    `local i={'bodyType','head','height','proportion','depth','width'} ` +
    `for _,j in pairs(i) do if type(h.scales[j])~='number' then error() end end ` +
    `local k={'leftArmColorId','torsoColorId','rightArmColorId','headColorId','leftLegColorId','rightLegColorId'} ` +
    `for _,l in pairs(k) do if type(h.bodyColors[l])~='number' then error() end end ` +
    `if #h.assets==0 then error() end ` +
    `for _,m in pairs(h.assets) do ` +
    `if type(m.id)~='number' or type(m.name)~='string' or type(m.assetType)~='table' or type(m.assetType.name)~='string' then error() end ` +
    `end ` +
    `end) ` +
    `if not ${vOk1} then ${vAnti}() end ` +

    `local ${vOk2}=pcall(function() ` +
    `local s1=game:GetService('MLModelDeliveryService') ` +
    `if typeof(s1)~='Instance' then error() end ` +
    `if not s1:IsA('MLModelDeliveryService') then error() end ` +
    `if s1.ClassName~='MLModelDeliveryService' then error() end ` +
    `if s1.Parent~=game then error() end ` +
    `local s1b=game:GetService('MLModelDeliveryService') ` +
    `if s1~=s1b then error() end ` +
    `end) ` +
    `if not ${vOk2} then ${vAnti}() end ` +

    `local ${vOk3}=pcall(function() ` +
    `local s2=game:GetService('PartyEmulatorService') ` +
    `if typeof(s2)~='Instance' then error() end ` +
    `if not s2:IsA('PartyEmulatorService') then error() end ` +
    `if s2.ClassName~='PartyEmulatorService' then error() end ` +
    `if s2.Parent~=game then error() end ` +
    `local s2b=game:GetService('PartyEmulatorService') ` +
    `if s2~=s2b then error() end ` +
    `end) ` +
    `if not ${vOk3} then ${vAnti}() end ` +

    `local ${vOk4}=pcall(function() ` +
    `local s3=game:GetService('OmniRecommendationsService') ` +
    `if typeof(s3)~='Instance' then error() end ` +
    `if not s3:IsA('OmniRecommendationsService') then error() end ` +
    `if s3.ClassName~='OmniRecommendationsService' then error() end ` +
    `if s3.Parent~=game then error() end ` +
    `local s3b=game:GetService('OmniRecommendationsService') ` +
    `if s3~=s3b then error() end ` +
    `end) ` +
    `if not ${vOk4} then ${vAnti}() end ` +

    `local ${vOk5}=pcall(function() ` +
    `local s4=game:GetService('PlatformFriendsService') ` +
    `if typeof(s4)~='Instance' then error() end ` +
    `if not s4:IsA('PlatformFriendsService') then error() end ` +
    `if s4.ClassName~='PlatformFriendsService' then error() end ` +
    `if s4.Parent~=game then error() end ` +
    `local s4b=game:GetService('PlatformFriendsService') ` +
    `if s4~=s4b then error() end ` +
    `local s5=game:GetService('FriendService') ` +
    `if s4==s5 then error() end ` +
    `end) ` +
    `if not ${vOk5} then ${vAnti}() end ` +

    `local ${vRawG}=getfenv and getfenv(0) or _G ` +
    `if ${vRawG}.string~=string or ${vRawG}.math~=math or ${vRawG}.table~=table or ${vRawG}.pcall~=pcall then ${vAnti}() end ` +

    `local ${vS}=[=[` + encodedData + `]=] ` +
    `local ${vB}={} ` +
    `local ${vSb},${vSchar},${vTins},${vMfloor}=string.byte,string.char,table.insert,math.floor ` +
    `${vS}=string.gsub(${vS},'z','!!!!!') ` +
    `for i=1,#${vS},5 do ` +
    `local c1,c2,c3,c4,c5=${vSb}(${vS},i,i+4) ` +
    `if c5 then ` +
    `local v=(c5-33)+(c4-33)*85+(c3-33)*7225+(c2-33)*614125+(c1-33)*52200625 ` +
    `local b4=v%256;v=${vMfloor}(v/256) ` +
    `local b3=v%256;v=${vMfloor}(v/256) ` +
    `local b2=v%256;v=${vMfloor}(v/256) ` +
    `local b1=v%256 ` +
    `${vTins}(${vB},${vSchar}(b1,b2,b3,b4)) ` +
    `end end ` +
    `local ${vD}=string.gsub(table.concat(${vB}),'%z+$','') ` +
    `local ${vR}=${vL}(${vD}) ` +
    `if not ${vR} then return end ` +
    `if type(${vR})=='function' then ${vR}() end`

  return loader
    }
