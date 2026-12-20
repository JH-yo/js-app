import { h, render, Fragment, Component as PComponent } from './preact.mjs';
const DB_VERSION = "202612012057";
const APP_BUILD = "1220-2013";
const TPL = [["div",{"style":"width: 100%; max-width: 560px; margin: 0 auto; height: 100dvh; position: relative; overflow: hidden; background: #F2F4F6; font-family: 'Noto Sans KR', system-ui, sans-serif; color: #191F28; display: flex; flex-direction: column"},[["?",["isLog"],[["div",{"style":"display: flex; flex-direction: column; height: calc(100dvh - 64px)"},[["header",{"style":"padding: 4px 8px 8px; background: #FFFFFF; border-bottom: none"},[["div",{"style":"display: flex; align-items: center; gap: 2px"},[["button",{"onclick":{"h":["prevDay"]},"aria-label":"이전 날","style":"width: 40px; height: 40px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"#191F28","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M15 18l-6-6 6-6"},[]]]]]],["div",{"style":"flex-grow: 1; text-align: center; font-size: 18px; font-weight: 700"},[["~",["",["dayLabel"],""]],["span",{"style":"font-size: 13px; font-weight: 400; color: #8B95A1"},[["~",[" · ",["dayBadge"],""]]]]]],["button",{"onclick":{"h":["nextDay"]},"aria-label":"다음 날","style":"width: 40px; height: 40px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"#191F28","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M9 18l6-6-6-6"},[]]]]]]]],["div",{"style":"display: flex; gap: 6px; padding: 0 4px"},[["div",{"style":"flex: 1; background: #E6F8F1; border-radius: 9px; padding: 5px 10px; font-size: 13px; color: #087F5B; display: flex; justify-content: space-between"},[["span",{},["영어 ",["b",{"style":"font-size: 15px"},[["~",["",["enTotal"],""]]]]]],["span",{},[["~",["목표 ",["enPct"],""]]]]]],["div",{"style":"flex: 1; background: #FFF3E4; border-radius: 9px; padding: 5px 10px; font-size: 13px; color: #D9480F; display: flex; justify-content: space-between"},[["span",{},["한글 ",["b",{"style":"font-size: 15px"},[["~",["",["koTotal"],""]]]]]],["span",{},[["~",["목표 ",["koPct"],""]]]]]]]]]],["main",{"style":"flex-grow: 1; overflow-y: auto; padding: 6px 10px 24px; display: flex; flex-direction: column; gap: 6px"},[["*",["cards"],"c",[["div",{"style":"display: flex; flex-direction: column; gap: 4px; flex-shrink: 0"},[["?",["c","groupTitle"],[["div",{"style":{"m":["font-size: 12px; font-weight: 700; padding: 2px 4px 0; color: ",["c","ink"],""]}},[["~",["",["c","groupTitle"],""]]]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; padding: 7px 10px 9px 12px; display: flex; flex-direction: column; gap: 6px; border: 1px solid #E5E8EB"},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["span",{"style":{"m":["width: 9px; height: 9px; border-radius: 5px; background: ",["c","color"],""]}},[]],["span",{"style":"font-size: 15px; font-weight: 700; line-height: 28px"},[["~",["",["c","name"],""]]]],["span",{"style":"margin-left: auto; font-size: 15px; font-weight: 700"},[["~",["",["c","total"],""]]]]]],["div",{"style":"display: flex; gap: 8px"},[["*",["c","quick"],"q",[["button",{"onclick":{"h":["q","add"]},"style":{"m":["flex: 1; height: 42px; border-radius: 11px; border: none; background: ",["c","soft"],"; color: ",["c","ink"],"; font-family: inherit; font-size: 17px; font-weight: 700; cursor: pointer"]}},[["~",["",["q","label"],""]]]]]]]],["?",["c","hint"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["c","hint"],""]]]]]]]]]]]],["?",["hasReading"],[["div",{"style":"font-size: 12px; font-weight: 700; padding: 2px 4px 0; color: #087F5B"},["읽는 중인 책 · 누르면 쪽수 넣기"]],["*",["reading"],"r",[["button",{"onclick":{"h":["r","open"]},"style":"flex-shrink: 0; background: #FFFFFF; border-radius: 16px; border: 1px solid #E5E8EB; padding: 9px 12px; display: flex; flex-direction: column; gap: 5px; text-align: left; font-family: inherit; color: #191F28; cursor: pointer"},[["span",{"style":"display: flex; justify-content: space-between; gap: 8px; width: 100%"},[["span",{"style":"font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"},[["~",["",["r","title"],""]]]],["span",{"style":"font-size: 13px; color: #087F5B; white-space: nowrap"},[["~",["",["r","prog"],""]]]]]],["?",["r","hasBar"],[["span",{"style":"display: block; width: 100%; height: 6px; border-radius: 3px; background: #E6F8F1; overflow: hidden"},[["span",{"style":{"m":["display: block; ",["r","bar"],""]}},[]]]]]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["r","since"],""]]]]]]]]]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; padding: 6px 4px 0"},[["~",["",["logTitle"],""]]]],["div",{"style":"background: #FFFFFF; border-radius: 20px; border: none"},[["*",["timeline"],"t",[["div",{"style":"display: flex; align-items: center; gap: 8px; padding: 2px 2px 2px 12px; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"font-size: 13px; color: #8B95A1; width: 40px"},[["~",["",["t","time"],""]]]],["span",{"style":{"m":["width: 8px; height: 8px; border-radius: 4px; background: ",["t","color"],""]}},[]],["span",{"style":"font-size: 14px; flex-grow: 1"},[["~",["",["t","text"],""]]]],["?",["t","canEdit"],[["button",{"onclick":{"h":["t","edit"]},"aria-label":"이 기록 고치기","style":"width: 40px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer"},[["svg",{"width":"19","height":"19","viewBox":"0 0 24 24","fill":"none","stroke":"#4E5968","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M12 20h9"},[]],["path",{"d":"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"},[]]]]]]]],["button",{"onclick":{"h":["t","del"]},"aria-label":"이 기록 지우기","style":"width: 40px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer"},[["svg",{"width":"19","height":"19","viewBox":"0 0 24 24","fill":"none","stroke":"#F04452","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 6h18"},[]],["path",{"d":"M8 6V4h8v2"},[]],["path",{"d":"M19 6l-1 14H6L5 6"},[]],["path",{"d":"M10 11v6M14 11v6"},[]]]]]]]]]]]]]]]]]],["?",["isStats"],[["div",{"style":"display: flex; flex-direction: column; height: calc(100dvh - 64px)"},[["header",{"style":"padding: 14px 16px 10px; background: #FFFFFF; border-bottom: none; display: flex; flex-direction: column; gap: 8px"},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["span",{"style":"font-size: 22px; font-weight: 700"},["통계"]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["statNote"],""]]]],["button",{"onclick":{"h":["exportXlsx"]},"style":"margin-left: auto; height: 36px; padding: 0 12px; border-radius: 18px; border: 1px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 4px; cursor: pointer"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M12 3v12M7 10l5 5 5-5M4 21h16"},[]]]],"엑셀"]]]],["div",{"style":"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; background: #F2F4F6; border-radius: 12px; padding: 4px"},[["*",["statTabs"],"t",[["button",{"onclick":{"h":["t","pick"]},"style":{"m":["height: 40px; border-radius: 9px; border: none; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; ",["t","style"],""]}},[["~",["",["t","label"],""]]]]]]]],["div",{"style":"display: flex; align-items: center; justify-content: center; gap: 4px"},[["button",{"onclick":{"h":["statPrev"]},"aria-label":"이전 기간","style":"width: 36px; height: 32px; border: none; background: transparent; font-family: inherit; font-size: 20px; color: #191F28; cursor: pointer"},["‹"]],["span",{"style":"font-size: 15px; font-weight: 700; white-space: nowrap"},[["~",["",["period"],""]]]],["button",{"onclick":{"h":["statNext"]},"aria-label":"다음 기간","style":{"m":["width: 36px; height: 32px; border: none; background: transparent; font-family: inherit; font-size: 20px; cursor: pointer; ",["statNextStyle"],""]}},["›"]],["?",["statIsPast"],[["button",{"onclick":{"h":["statToday"]},"style":"height: 26px; padding: 0 8px; border-radius: 13px; border: 1px solid #E5E8EB; background: #FFFFFF; color: #4E5968; font-family: inherit; font-size: 12px; cursor: pointer"},["오늘"]]]]]]]],["main",{"style":"flex-grow: 1; overflow-y: auto; padding: 10px 12px 24px; display: flex; flex-direction: column; gap: 10px"},[["div",{"style":"display: flex; gap: 8px"},[["div",{"style":"flex: 1; background: #E6F8F1; border-radius: 12px; padding: 10px 12px"},[["div",{"style":"font-size: 12px; color: #087F5B"},["영어 합계"]],["div",{"style":"font-size: 20px; font-weight: 700; color: #087F5B"},[["~",["",["sEnTotal"],""]]]],["div",{"style":"font-size: 13px; color: #087F5B"},[["~",["목표의 ",["sEnPct"],""]]]]]],["div",{"style":"flex: 1; background: #FFF3E4; border-radius: 12px; padding: 10px 12px"},[["div",{"style":"font-size: 12px; color: #D9480F"},["한글 합계"]],["div",{"style":"font-size: 20px; font-weight: 700; color: #D9480F"},[["~",["",["sKoTotal"],""]]]],["div",{"style":"font-size: 13px; color: #D9480F"},[["~",["목표의 ",["sKoPct"],""]]]]]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 12px"},[["div",{"style":"display: flex; align-items: baseline"},[["span",{"style":"font-size: 15px; font-weight: 700"},["목표 대비"]],["span",{"style":"margin-left: 8px; font-size: 12px; color: #8B95A1"},[["~",["",["goalBasis"],""]]]]]],["*",["goalRows"],"g",[["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["div",{"style":"display: flex; align-items: baseline; gap: 6px"},[["span",{"style":"font-size: 15px; font-weight: 700"},[["~",["",["g","name"],""]]]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["g","detail"],""]]]],["span",{"style":{"m":["margin-left: auto; font-size: 17px; font-weight: 700; color: ",["g","ink"],""]}},[["~",["",["g","pct"],""]]]]]],["div",{"style":"height: 10px; background: #F2F4F6; border-radius: 5px; overflow: hidden"},[["div",{"style":{"h":["g","bar"]}},[]]]]]]]],["button",{"onclick":{"h":["toSettings"]},"style":"align-self: flex-start; height: 36px; padding: 0 12px; border-radius: 18px; border: none; background: #F2F4F6; font-family: inherit; font-size: 13px; color: #4E5968; cursor: pointer"},["목표 시간 바꾸기 (설정)"]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 4px 12px"},[["div",{"style":"display: flex; align-items: center; min-height: 32px; font-size: 12px; color: #8B95A1; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"flex-grow: 1"},[]],["span",{"style":"width: 64px; text-align: right"},["권수"]],["span",{"style":"width: 84px; text-align: right"},["쪽수"]]]],["div",{"style":"display: flex; align-items: center; min-height: 44px; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"font-size: 15px; flex-grow: 1"},["영책"]],["span",{"style":"width: 64px; text-align: right; font-size: 16px; font-weight: 700; color: #087F5B"},[["~",["",["enBooks"],""]]]],["span",{"style":"width: 84px; text-align: right; font-size: 15px; font-weight: 700"},[["~",["",["readPages"],""]]]]]],["div",{"style":"display: flex; align-items: center; min-height: 44px; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"font-size: 15px; flex-grow: 1"},["한책"]],["span",{"style":"width: 64px; text-align: right; font-size: 16px; font-weight: 700; color: #087F5B"},[["~",["",["koBooks"],""]]]],["span",{"style":"width: 84px; text-align: right; font-size: 15px; font-weight: 700"},[["~",["",["koPages"],""]]]]]],["div",{"style":"display: flex; align-items: center; min-height: 44px"},[["span",{"style":"font-size: 15px; font-weight: 700; flex-grow: 1"},["합계"]],["span",{"style":"width: 64px; text-align: right; font-size: 16px; font-weight: 700; color: #087F5B"},[["~",["",["allBooks"],""]]]],["span",{"style":"width: 84px; text-align: right; font-size: 15px; font-weight: 700"},[["~",["",["allPages"],""]]]]]],["div",{"style":"font-size: 12px; color: #8B95A1; padding: 0 0 10px"},["권수 = 이 기간에 다 읽은 책 (같은 책을 또 읽으면 또 1권) · 쪽수 = 이 기간에 읽은 쪽 (나눠 읽은 쪽 포함)"]]]],["?",["levelHas"],[["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 8px"},[["div",{"style":"display: flex; align-items: center; gap: 8px"},[["span",{"style":"font-size: 15px; font-weight: 700; flex-grow: 1"},["레벨별"]],["div",{"style":"display: flex; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["*",["pMeasures"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["height: 32px; padding: 0 10px; border: none; border-radius: 8px; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["*",["levelSets"],"ls",[["div",{"style":"font-size: 14px; font-weight: 700"},[["~",["",["ls","title"],""]]]],["div",{"style":"display: flex; height: 28px; border-radius: 8px; overflow: hidden; background: #F2F4F6"},[["*",["ls","bars"],"v",[["div",{"style":{"h":["v","style"]}},[["~",["",["v","label"],""]]]]]]]],["div",{"style":"font-size: 12px; color: #4E5968; margin-bottom: 6px"},[["~",["",["ls","detail"],""]]]]]],["?",["levelEmpty"],[["div",{"style":"font-size: 13px; color: #8B95A1"},[["~",["",["levelEmpty"],""]]]]]]]]]],["?",["lvHas"],[["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 10px"},[["div",{"style":"display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap"},[["span",{"style":"font-size: 15px; font-weight: 700"},["레벨별 · 월별 읽은 책"]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["lvSpan"],""]]]]]],["div",{"style":"display: flex; gap: 6px; flex-wrap: wrap"},[["div",{"style":"display: flex; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["*",["lvLangs"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["height: 34px; padding: 0 12px; border: none; border-radius: 8px; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["div",{"style":"display: flex; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["*",["lvMeasures"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["height: 34px; padding: 0 10px; border: none; border-radius: 8px; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["div",{"style":"overflow-x: auto; margin: 0 -4px"},[["table",{"style":"border-collapse: collapse; width: 100%; font-size: 13px; font-variant-numeric: tabular-nums"},[["thead",{},[["tr",{},[["th",{"style":"padding: 6px; text-align: left; font-size: 12px; color: #8B95A1; border-bottom: none; white-space: nowrap"},["월"]],["*",["lvHead"],"h",[["th",{"style":"padding: 6px; text-align: right; font-size: 12px; color: #4E5968; border-bottom: none; white-space: nowrap"},[["~",["",["h","label"],""]]]]]],["th",{"style":"padding: 6px; text-align: right; font-size: 12px; color: #4E5968; border-bottom: none; white-space: nowrap"},["합계"]]]]]],["tbody",{},[["*",["lvRows"],"r",[["tr",{},[["td",{"style":"padding: 7px 6px; font-weight: 700; white-space: nowrap; border-bottom: 1px solid #F2F4F6"},[["~",["",["r","m"],""]]]],["*",["r","cells"],"c",[["td",{"style":{"h":["c","style"]}},[["~",["",["c","v"],""]]]]]],["td",{"style":"padding: 7px 6px; text-align: right; font-weight: 700; white-space: nowrap; border-bottom: 1px solid #F2F4F6"},[["~",["",["r","total"],""]]]]]]]],["tr",{},[["td",{"style":"padding: 8px 6px; font-weight: 700; white-space: nowrap; border-top: 2px solid #191F28"},["합계"]],["*",["lvTotCells"],"c",[["td",{"style":"padding: 8px 6px; text-align: right; font-weight: 700; white-space: nowrap; border-top: 2px solid #191F28"},[["~",["",["c","v"],""]]]]]],["td",{"style":"padding: 8px 6px; text-align: right; font-weight: 700; white-space: nowrap; border-top: 2px solid #191F28; color: #087F5B"},[["~",["",["lvTotal"],""]]]]]]]]]]]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; margin-top: 4px"},[["~",["",["lvSumHead"],""]]]],["*",["lvSums"],"x",[["div",{"style":"display: flex; flex-direction: column; gap: 4px"},[["div",{"style":"display: flex; align-items: baseline; gap: 8px"},[["span",{"style":"font-size: 15px; font-weight: 700; width: 44px"},[["~",["",["x","lv"],""]]]],["span",{"style":"font-size: 13px; color: #4E5968; flex-grow: 1"},[["~",["",["x","line"],""]]]],["span",{"style":"font-size: 13px; font-weight: 700"},[["~",["",["x","pct"],""]]]]]],["div",{"style":"height: 8px; background: #F2F4F6; border-radius: 4px"},[["div",{"style":{"h":["x","bar"]}},[]]]]]]]],["div",{"style":"font-size: 12px; color: #8B95A1"},["레벨은 잠수네 레벨이에요. 다시 읽은 것도 쪽수와 권수에 들어가요 (같은 책을 두 번 다 읽으면 2권)."]]]]]],["?",["showCum"],[["section",{"style":"background: #191F28; color: #FFFFFF; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 4px"},[["div",{"style":"font-size: 13px; color: #E5E8EB"},[["~",["",["cumHead"],""]]]],["div",{"style":"font-size: 18px; font-weight: 700"},[["~",["",["cumLine1"],""]]]],["div",{"style":"font-size: 13px; color: #E5E8EB"},[["~",["",["cumLine2"],""]]]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 4px 12px 8px"},[["div",{"style":"display: flex; align-items: center; min-height: 40px; font-size: 13px; font-weight: 700; color: #4E5968; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"width: 44px"},["월"]],["span",{"style":"flex: 1; text-align: right"},["한글 쪽수"]],["span",{"style":"flex: 1; text-align: right"},["영어 쪽수"]]]],["*",["monthRows"],"mr",[["div",{"style":"display: flex; align-items: center; min-height: 36px; font-size: 14px; border-bottom: 1px solid #F2F4F6"},[["span",{"style":"width: 44px; font-weight: 700"},[["~",["",["mr","m"],""]]]],["span",{"style":"flex: 1; text-align: right"},[["~",["",["mr","ko"],""]]]],["span",{"style":"flex: 1; text-align: right"},[["~",["",["mr","en"],""]]]]]]]]]]]]]]]]]],["?",["isList"],[["div",{"style":"display: flex; flex-direction: column; height: calc(100dvh - 64px)"},[["header",{"style":"padding: 6px 10px 6px; background: #FFFFFF; border-bottom: none; display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; gap: 3px; background: #F2F4F6; border-radius: 12px; padding: 3px"},[["*",["modes"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex: 1; min-width: 0; height: 34px; border-radius: 9px; border: none; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; position: relative; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]],["?",["o","dot"],[["span",{"style":"position: absolute; top: 5px; right: 5px; width: 8px; height: 8px; border-radius: 4px; background: #F04452"},[]]]]]]]]]],["?",["isListMode"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["div",{"style":"flex: 1 1 0; min-width: 0; display: flex; gap: 2px; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["*",["langBtns"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex: 1; min-width: 0; height: 30px; border-radius: 8px; border: none; font-family: inherit; font-size: 13px; white-space: nowrap; font-weight: 700; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]],["button",{"onclick":{"h":["pickEtc"]},"aria-pressed":{"h":["etcOn"]},"style":{"m":["flex: 0.8; min-width: 0; height: 30px; border-radius: 8px; border: none; font-family: inherit; font-size: 13px; white-space: nowrap; font-weight: 700; flex-shrink: 0; cursor: pointer; ",["etcStyle"],""]}},["기타"]]]],["?",["showFilt"],[["button",{"onclick":{"h":["filtGo"]},"style":"flex: 1 1 0; min-width: 0; height: 36px; border-radius: 10px; border: 1px solid #E5E8EB; background: #FFFFFF; font-family: inherit; font-size: 13px; font-weight: 700; color: #191F28; display: flex; align-items: center; gap: 6px; padding: 0 8px; cursor: pointer"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M3 5h18M6 12h12M10 19h4"},[]]]],["span",{"style":"flex-grow: 1; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"},[["~",["",["filtLabel"],""]]]],["span",{"style":"color: #8B95A1"},["▾"]]]]]]]],["?",["isWeekly"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["button",{"onclick":{"h":["prevMonth"]},"aria-label":"이전 달","style":"width: 26px; flex-shrink: 0; height: 34px; border: none; background: transparent; font-family: inherit; font-size: 16px; color: #4E5968; cursor: pointer"},["‹"]],["span",{"style":"height: 34px; padding: 0 8px; border-radius: 8px; background: #F2F4F6; font-size: 14px; font-weight: 700; display: flex; align-items: center; flex-shrink: 0; white-space: nowrap"},[["~",["",["monthLabel"],""]]]],["button",{"onclick":{"h":["nextMonth"]},"aria-label":"다음 달","style":"width: 26px; flex-shrink: 0; height: 34px; border: none; background: transparent; font-family: inherit; font-size: 16px; color: #4E5968; cursor: pointer"},["›"]],["*",["weeks"],"w",[["button",{"onclick":{"h":["w","pick"]},"style":{"m":["flex: 1 1 0; min-width: 0; height: 34px; padding: 0 2px; border-radius: 8px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["w","style"],""]}},[["~",["",["w","label"],""]]]]]]]]]],["?",["isEtc"],[["div",{"style":"display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px"},[["button",{"onclick":{"h":["openManual"]},"style":"height: 36px; border-radius: 10px; border: none; background: #F2F4F6; color: #191F28; font-family: inherit; font-size: 15px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3"},[]]]],"찾기 · 직접 입력"]]]],["div",{"style":"display: flex; gap: 6px"},[["*",["etcLangs"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["height: 34px; padding: 0 12px; border-radius: 17px; font-family: inherit; font-size: 13px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["button",{"onclick":{"h":["toTodo"]},"style":{"m":["height: 30px; border-radius: 8px; border: none; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["todoStyle"],""]}},[["~",["",["todoLabel"],""]]]],["button",{"onclick":{"h":["toDone"]},"style":{"m":["height: 30px; border-radius: 8px; border: none; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["doneStyle"],""]}},[["~",["",["doneLabel"],""]]]]]]]],["?",["isFind"],[["label",{"style":"display: flex; align-items: center; gap: 8px; height: 46px; border-radius: 12px; border: 1.5px solid #0CA678; padding: 0 12px; background: #FFFFFF"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"#8B95A1","stroke-width":"2","aria-hidden":"true"},[["circle",{"cx":"11","cy":"11","r":"7"},[]],["path",{"d":"M20 20l-3.5-3.5"},[]]]],["input",{"id":"f-q","type":"search","value":{"h":["fq"]},"onchange":{"h":["onFq"]},"placeholder":"제목이나 작가 (예: magic school bus)","style":"flex-grow: 1; min-width: 0; border: none; outline: none; font-family: inherit; font-size: 16px; color: #191F28; background: transparent"},[]]]],["div",{"style":"display: flex; gap: 5px"},[["*",["fLangs"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["flex: 1 1 auto; min-width: 0; height: 34px; padding: 0 6px; border-radius: 17px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]],["*",["fToggles"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["flex: 1 1 auto; min-width: 0; height: 34px; padding: 0 6px; border-radius: 17px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["?",["isWant"],[["div",{"style":"display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px"},[["*",["wLibs"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["flex-shrink: 0; height: 34px; padding: 0 12px; border-radius: 17px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["?",["isOut"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["대출 ",["loanDaysText"]," · 네모 = 읽음 · 연장하면 반납일을 눌러 바꿔요"]]]]]]]],["main",{"style":"flex-grow: 1; overflow-y: auto; padding: 6px 8px 88px; display: flex; flex-direction: column; gap: 6px"},[["?",["isListMode"],[["?",["listNote"],[["div",{"style":"font-size: 13px; line-height: 1.45; color: #B5400B; background: #FFF3E4; border-radius: 10px; padding: 8px 10px"},[["~",["",["listNote"],""]]]]]],["?",["showViewToggle"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["button",{"onclick":{"h":["toOrder"]},"style":{"m":["height: 30px; padding: 0 10px; border-radius: 15px; font-family: inherit; font-size: 12px; cursor: pointer; ",["orderStyle"],""]}},[["~",["",["orderLabel"],""]]]],["?",["notLibView"],[["button",{"onclick":{"h":["toLib"]},"style":{"m":["height: 30px; padding: 0 10px; border-radius: 15px; font-family: inherit; font-size: 12px; cursor: pointer; ",["libStyle"],""]}},["도서관별 · 청구기호순"]],["?",["showProg"],[["span",{"style":"margin-left: auto; font-size: 12px; color: #8B95A1; white-space: nowrap"},[["~",["",["progText"],""]]]]]]]],["?",["isLibView"],[["*",["libPicks"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["flex: 1 1 auto; min-width: 0; height: 30px; padding: 0 4px; border-radius: 15px; font-family: inherit; font-size: 12px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]]]],["?",["callBtnShow"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["callBtnLabel"],""]]]]]],["*",["groups"],"g",[["div",{"style":"display: flex; flex-direction: column; gap: 5px"},[["?",["g","title"],[["div",{"style":"font-size: 12px; font-weight: 700; color: #4E5968; padding: 4px 4px 0"},[["~",["",["g","title"],""]]]]]],["*",["g","items"],"b",[["div",{"style":"background: #FFFFFF; border: none; border-radius: 14px; padding: 5px 2px 6px 0; display: flex; gap: 2px; align-items: flex-start"},[["button",{"onclick":{"h":["b","act"]},"aria-label":{"h":["b","actLabel"]},"style":"width: 42px; height: 40px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["span",{"style":{"h":["b","boxStyle"]}},[["~",["",["b","boxMark"],""]]]]]],["div",{"style":"flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding-top: 3px"},[["?",["b","cn"],[["div",{"style":"font-size: 15px; font-weight: 700; color: #087F5B"},[["~",["",["b","cn"],""]]]]]],["div",{"style":"font-size: 15px; font-weight: 700; line-height: 1.3"},[["~",["",["b","title"],""]]]],["?",["b","meta"],[["div",{"style":"font-size: 12px; color: #8B95A1; line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"},[["~",["",["b","meta"],""]]]]]],["?",["b","dateLabel"],[["button",{"onclick":{"h":["b","editDates"]},"style":"align-self: flex-start; min-height: 36px; padding: 0 10px; margin-top: 2px; border-radius: 18px; border: none; background: #F2F4F6; font-family: inherit; font-size: 13px; color: #191F28; display: flex; align-items: center; gap: 6px; cursor: pointer"},[["~",["",["b","dateLabel"],""]],["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z"},[]]]]]]]],["?",["b","hasChips"],[["div",{"style":"display: flex; flex-wrap: wrap; gap: 3px; margin-top: 1px"},[["*",["b","chips"],"x",[["span",{"style":{"h":["x","style"]}},[["~",["",["x","text"],""]]]]]]]]]]]],["?",["b","showAgain"],[["button",{"onclick":{"h":["b","again"]},"style":"align-self: center; height: 44px; padding: 0 12px; border-radius: 22px; border: none; background: #E6F8F1; color: #087F5B; font-family: inherit; font-size: 14px; font-weight: 700; flex-shrink: 0; cursor: pointer"},["또 읽음"]]]],["?",["b","showLoan"],[["button",{"onclick":{"h":["b","loanGo"]},"aria-label":{"h":["b","loanLabel"]},"aria-pressed":{"h":["b","loanOn"]},"style":{"m":["width: 40px; height: 40px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer; ",["b","loanStyle"],""]}},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":{"h":["b","loanIcon"]},"stroke":"currentColor","stroke-width":"2","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M6 3h12v18l-6-4.5L6 21z"},[]]]]]]]],["?",["b","canRemove"],[["button",{"onclick":{"h":["b","remove"]},"aria-label":{"h":["b","removeLabel"]},"style":"width: 44px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"#8B95A1","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M18 6L6 18M6 6l12 12"},[]]]]]]]]]]]]]]]],["?",["showMore"],[["button",{"onclick":{"h":["moreGo"]},"style":"height: 48px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 15px; color: #191F28; cursor: pointer"},[["~",["",["moreLabel"],""]]]]]],["?",["libNote"],[["div",{"style":"font-size: 12px; color: #8B95A1; text-align: center; padding: 4px 8px"},[["~",["",["libNote"],""]]]]]],["?",["emptyAll"],[["div",{"style":"padding: 32px 12px; text-align: center; font-size: 14px; line-height: 1.5; color: #8B95A1"},[["~",["",["emptyText"],""]]]]]]]],["?",["isFind"],[["div",{"style":"font-size: 13px; color: #8B95A1; padding: 2px 2px 0"},[["~",["",["fCount"],""]]]],["*",["fItems"],"b",[["div",{"style":"background: #FFFFFF; border: none; border-radius: 16px; padding: 8px 8px 8px 4px; display: flex; gap: 4px; align-items: flex-start"},[["button",{"onclick":{"h":["b","toggle"]},"aria-label":{"h":["b","toggleLabel"]},"style":"width: 44px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["span",{"style":{"h":["b","boxStyle"]}},[["~",["",["b","boxMark"],""]]]]]],["button",{"onclick":{"h":["b","open"]},"style":"flex-grow: 1; min-width: 0; border: none; background: transparent; text-align: left; font-family: inherit; color: #191F28; padding: 4px 0 0; display: flex; flex-direction: column; gap: 3px; cursor: pointer"},[["span",{"style":"font-size: 16px; font-weight: 700; line-height: 1.35"},[["~",["",["b","title"],""]]]],["span",{"style":"font-size: 13px; color: #8B95A1; line-height: 1.4"},[["~",["",["b","meta"],""]]]],["?",["b","hasChips"],[["div",{"style":"display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px"},[["*",["b","chips"],"x",[["span",{"style":{"h":["x","style"]}},[["~",["",["x","text"],""]]]]]]]]]]]]]]]],["?",["fMore"],[["button",{"onclick":{"h":["moreGo"]},"style":"height: 48px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 15px; color: #191F28; cursor: pointer"},[["~",["",["fMoreLabel"],""]]]]]],["button",{"onclick":{"h":["fManual"]},"style":"height: 44px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #087F5B; font-weight: 700; cursor: pointer"},["찾는 책이 없으면 · 직접 넣기"]]]],["?",["isWant"],[["?",["wEmpty"],[["div",{"style":"padding: 28px 12px; text-align: center; font-size: 14px; line-height: 1.6; color: #8B95A1"},["빌릴 책이 없어요.",["br",{},[]],"'찾기'에서 여러 권 골라 담거나, 책 정보 창에서 '빌릴 책에 담기'를 누르세요."]],["button",{"onclick":{"h":["toFind"]},"style":"align-self: center; height: 44px; padding: 0 18px; border-radius: 22px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},["책 찾으러 가기"]]]],["*",["wGroups"],"g",[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; padding: 6px 2px 0"},[["~",["",["g","title"],""]]]],["*",["g","items"],"b",[["div",{"style":"background: #FFFFFF; border: none; border-radius: 16px; padding: 8px 8px 8px 4px; display: flex; gap: 4px; align-items: flex-start"},[["?",["b","canPick"],[["button",{"onclick":{"h":["b","pick"]},"aria-label":{"h":["b","pickLabel"]},"style":"width: 44px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["span",{"style":{"h":["b","boxStyle"]}},[["~",["",["b","boxMark"],""]]]]]]]],["?",["b","noPick"],[["span",{"style":"width: 44px; flex-shrink: 0"},[]]]],["div",{"style":"flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-top: 4px"},[["?",["b","cn"],[["div",{"style":"font-size: 17px; font-weight: 700; color: #087F5B"},[["~",["",["b","cn"],""]]]]]],["button",{"onclick":{"h":["b","open"]},"style":"border: none; background: transparent; padding: 0; text-align: left; font-family: inherit; font-size: 16px; font-weight: 700; line-height: 1.35; color: #191F28; cursor: pointer"},[["~",["",["b","title"],""]]]],["div",{"style":"font-size: 13px; color: #8B95A1"},[["~",["",["b","meta"],""]]]],["?",["b","other"],[["div",{"style":"font-size: 12px; color: #4E5968"},[["~",["",["b","other"],""]]]]]],["?",["b","status"],[["div",{"style":{"m":["font-size: 13px; ",["b","statusStyle"],""]}},[["~",["",["b","status"],""]]]]]],["?",["b","showIll"],[["button",{"onclick":{"h":["b","illGo"]},"style":"align-self: flex-start; height: 36px; padding: 0 12px; margin-top: 2px; border-radius: 18px; border: 1px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer"},["상호대차 신청했어요"]]]],["?",["b","showArr"],[["label",{"style":"align-self: flex-start; display: flex; align-items: center; gap: 6px; margin-top: 2px; font-size: 13px; color: #087F5B; font-weight: 700"},["도착했으면 찾을 기한",["input",{"id":{"h":["b","arrId"]},"type":"date","value":{"h":["b","arrIso"]},"min":{"h":["b","arrMin"]},"onchange":{"h":["b","arrChange"]},"style":"height: 36px; border-radius: 9px; border: 1px solid #C4CAD0; padding: 0 8px; font-family: inherit; font-size: 14px; color: #191F28"},[]]]]]]]],["button",{"onclick":{"h":["b","remove"]},"aria-label":{"h":["b","removeLabel"]},"style":"width: 40px; height: 40px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"#8B95A1","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M18 6L6 18M6 6l12 12"},[]]]]]]]]]]]]]]]],["?",["isOut"],[["?",["oEmpty"],[["div",{"style":"padding: 28px 12px; text-align: center; font-size: 14px; line-height: 1.6; color: #8B95A1"},["빌린 책이 없어요.",["br",{},[]],"빌릴 책에서 찾은 책을 체크하고 '빌렸어요'를 누르면 여기로 와요."]]]],["*",["oGroups"],"g",[["div",{"style":"display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; align-items: center; gap: 8px; padding: 6px 2px 0"},[["span",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; flex-grow: 1"},[["~",["",["g","title"],""]]]],["span",{"style":{"m":["font-size: 12px; font-weight: 700; border-radius: 6px; padding: 2px 8px; ",["g","ddStyle"],""]}},[["~",["",["g","dday"],""]]]]]],["*",["g","items"],"b",[["div",{"style":"background: #FFFFFF; border: none; border-radius: 16px; padding: 8px 8px 8px 4px; display: flex; gap: 4px; align-items: center"},[["button",{"onclick":{"h":["b","act"]},"aria-label":{"h":["b","actLabel"]},"style":"width: 44px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["span",{"style":{"h":["b","boxStyle"]}},[["~",["",["b","boxMark"],""]]]]]],["div",{"style":"flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"},[["button",{"onclick":{"h":["b","open"]},"style":"border: none; background: transparent; padding: 0; text-align: left; font-family: inherit; font-size: 16px; font-weight: 700; line-height: 1.35; color: #191F28; cursor: pointer"},[["~",["",["b","title"],""]]]],["div",{"style":"font-size: 13px; color: #8B95A1"},[["~",["",["b","meta"],""]]]],["label",{"style":"align-self: flex-start; display: flex; align-items: center; gap: 6px; font-size: 12px; color: #8B95A1"},["반납일",["input",{"id":{"h":["b","dueId"]},"type":"date","value":{"h":["b","dueIso"]},"min":{"h":["b","dueMin"]},"onchange":{"h":["b","dueChange"]},"style":"height: 32px; border-radius: 8px; border: 1px solid #E5E8EB; padding: 0 6px; font-family: inherit; font-size: 13px; color: #191F28"},[]]]]]],["button",{"onclick":{"h":["b","give"]},"aria-label":{"h":["b","giveLabel"]},"style":"height: 38px; padding: 0 12px; border-radius: 19px; border: none; background: #F2F4F6; font-family: inherit; font-size: 13px; font-weight: 700; color: #4E5968; flex-shrink: 0; cursor: pointer"},["반납"]]]]]]]]]]]]]],["?",["fBar"],[["div",{"style":"position: absolute; left: 10px; right: 10px; bottom: 74px; z-index: 4; background: #191F28; color: #FFFFFF; border-radius: 14px; padding: 6px 6px 6px 14px; display: flex; align-items: center; gap: 8px; box-shadow: 0 4px 14px rgba(0,0,0,.25)"},[["span",{"style":"flex-grow: 1; font-size: 15px; font-weight: 700"},[["~",["",["fBarText"],""]]]],["button",{"onclick":{"h":["fUnsel"]},"style":"height: 40px; padding: 0 10px; border: none; background: transparent; color: #E5E8EB; font-family: inherit; font-size: 13px; cursor: pointer"},["취소"]],["button",{"onclick":{"h":["fAdd"]},"style":"height: 44px; padding: 0 16px; border-radius: 11px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},["빌릴 책에 담기"]]]]]],["?",["wBar"],[["div",{"style":"position: absolute; left: 10px; right: 10px; bottom: 74px; z-index: 4; background: #191F28; color: #FFFFFF; border-radius: 14px; padding: 6px 6px 6px 14px; display: flex; align-items: center; gap: 8px; box-shadow: 0 4px 14px rgba(0,0,0,.25)"},[["span",{"style":"flex-grow: 1; font-size: 15px; font-weight: 700"},[["~",["",["wBarText"],""]]]],["button",{"onclick":{"h":["wBorrow"]},"style":"height: 44px; padding: 0 16px; border-radius: 11px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},[["~",["",["wBorrowLabel"],""]]]]]]]]]]]],["?",["isSettings"],[["div",{"style":"display: flex; flex-direction: column; height: calc(100dvh - 64px)"},[["header",{"style":"padding: 16px; background: #FFFFFF; border-bottom: none"},[["div",{"style":"font-size: 22px; font-weight: 700"},["설정"]],["div",{"style":"font-size: 12px; color: #8B95A1; margin-top: 2px"},["한 번 정하면 바꾸기 전까지 계속 적용돼요"]]]],["main",{"style":"flex-grow: 1; overflow-y: auto; padding: 12px 12px 24px; display: flex; flex-direction: column; gap: 10px"},[["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 10px"},[["div",{"style":"display: flex; align-items: baseline; gap: 6px"},[["span",{"style":"font-size: 15px; font-weight: 700"},["학년"]],["span",{"style":"font-size: 12px; color: #8B95A1"},["여러 개 고를 수 있어요"]]]],["div",{"style":"display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px"},[["*",["grades"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 44px; border-radius: 10px; font-family: inherit; font-size: 15px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["div",{"style":"display: flex; align-items: baseline; gap: 6px; padding-top: 2px"},[["span",{"style":"font-size: 15px; font-weight: 700"},["위클리 플랜"]],["span",{"style":"font-size: 12px; color: #8B95A1"},["여러 개 고를 수 있어요"]]]],["div",{"style":"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"},[["*",["plans"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 44px; border-radius: 10px; font-family: inherit; font-size: 15px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["div",{"style":"font-size: 13px; line-height: 1.5; color: #4E5968; background: #F2F4F6; border-radius: 10px; padding: 8px 10px"},[["~",["",["scopeSummary"],""]]]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 4px 12px 8px"},[["div",{"style":"font-size: 15px; font-weight: 700; padding: 10px 0 4px"},["하루 목표 시간"]],["*",["goalEdit"],"g",[["div",{"style":"display: flex; align-items: center; gap: 8px; min-height: 56px; border-bottom: 1px solid #F2F4F6"},[["span",{"style":{"m":["width: 10px; height: 10px; border-radius: 5px; background: ",["g","color"],""]}},[]],["span",{"style":"font-size: 15px; flex-grow: 1"},[["~",["",["g","name"],""]]]],["button",{"onclick":{"h":["g","down"]},"aria-label":{"h":["g","downLabel"]},"style":"width: 44px; height: 44px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 20px; cursor: pointer"},["−"]],["span",{"style":"width: 64px; text-align: center; font-size: 17px; font-weight: 700"},[["~",["",["g","value"],""]]]],["button",{"onclick":{"h":["g","up"]},"aria-label":{"h":["g","upLabel"]},"style":"width: 44px; height: 44px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 20px; cursor: pointer"},["+"]]]]]],["div",{"style":"font-size: 12px; color: #8B95A1; padding-top: 8px"},["5분 단위 · 통계의 '목표 대비 %'가 이 값으로 계산돼요"]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 4px 12px 10px"},[["div",{"style":"display: flex; align-items: center; gap: 8px; min-height: 56px"},[["span",{"style":"font-size: 15px; font-weight: 700; flex-grow: 1"},["도서관 대출 기간"]],["button",{"onclick":{"h":["loanDown"]},"aria-label":"대출 기간 하루 줄이기","style":"width: 44px; height: 44px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 20px; cursor: pointer"},["−"]],["span",{"style":"width: 64px; text-align: center; font-size: 17px; font-weight: 700"},[["~",["",["loanDaysText"],""]]]],["button",{"onclick":{"h":["loanUp"]},"aria-label":"대출 기간 하루 늘리기","style":"width: 44px; height: 44px; border-radius: 12px; border: none; background: #F2F4F6; font-family: inherit; font-size: 20px; cursor: pointer"},["+"]]]],["div",{"style":"font-size: 12px; color: #8B95A1"},["책 리스트 '빌린 책'의 반납일 = 빌린 날 + 이 기간 · 모든 도서관 같게 · 빌린 뒤 반납일은 책마다 바꿀 수 있어요"]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"font-size: 15px; font-weight: 700"},["소장을 보여줄 도서관"]],["div",{"style":"font-size: 14px"},["1. 강북문화정보도서관"]],["div",{"style":"font-size: 14px"},["2. 월계도서관"]],["div",{"style":"font-size: 14px"},["3. 장위행복누림도서관"]],["div",{"style":"font-size: 14px; color: #8B95A1"},["예비 · 월계어린이도서관 (세 곳에 없을 때 표시)"]],["div",{"style":"font-size: 12px; color: #8B95A1; line-height: 1.5"},[["~",["",["ownNote"],""]]]],["button",{"onclick":{"h":["libDiagGo"]},"style":"align-self: flex-start; height: 36px; padding: 0 12px; border-radius: 18px; border: none; background: #F2F4F6; font-family: inherit; font-size: 13px; cursor: pointer"},["도서관 연결 점검"]],["?",["libDiagText"],[["div",{"style":"font-size: 12px; color: #4E5968; line-height: 1.5"},[["~",["",["libDiagText"],""]]]]]]]],["section",{"style":"background: #FFFFFF; border-radius: 20px; border: none; padding: 12px; display: flex; flex-direction: column; gap: 8px"},[["div",{"style":"font-size: 15px; font-weight: 700"},["저장 · 가족"]],["div",{"style":{"m":["font-size: 14px; line-height: 1.45; color: ",["syncColor"],""]}},[["~",["",["syncText"],""]]]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px"},[["button",{"onclick":{"h":["syncNow"]},"style":"height: 44px; border-radius: 10px; border: none; background: #F2F4F6; font-family: inherit; font-size: 14px; color: #191F28; cursor: pointer"},["지금 저장·불러오기"]],["button",{"onclick":{"h":["copyFamilyLink"]},"style":"height: 44px; border-radius: 10px; border: none; background: #F2F4F6; font-family: inherit; font-size: 14px; color: #191F28; cursor: pointer"},["가족 설치 링크 복사"]]]],["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["dataVersion"],""]]]]]],["button",{"onclick":{"h":["exportXlsx"]},"style":"height: 48px; border-radius: 12px; border: 1px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},["기록 전체를 엑셀로 내려받기"]]]]]]]],["?",["toastShow"],[["div",{"style":"position: absolute; left: 12px; right: 12px; bottom: 76px; background: #191F28; color: #FFFFFF; border-radius: 12px; padding: 4px 4px 4px 14px; display: flex; align-items: center; gap: 8px"},[["span",{"style":"flex-grow: 1; font-size: 14px; line-height: 1.4; padding: 8px 0"},[["~",["",["toastText"],""]]]],["?",["toastUndo"],[["button",{"onclick":{"h":["undo"]},"style":"height: 44px; padding: 0 12px; border: none; background: transparent; color: #63E6BE; font-family: inherit; font-size: 14px; font-weight: 700; flex-shrink: 0; cursor: pointer"},["되돌리기"]]]],["?",["toastClose"],[["button",{"onclick":{"h":["closeToast"]},"style":"height: 44px; padding: 0 12px; border: none; background: transparent; color: #63E6BE; font-family: inherit; font-size: 14px; font-weight: 700; flex-shrink: 0; cursor: pointer"},["확인"]]]]]]]],["nav",{"style":"position: absolute; left: 0; right: 0; bottom: 0; height: 64px; background: #FFFFFF; border-top: 1px solid #F2F4F6; display: flex; padding: 0 4px"},[["*",["navs"],"n",[["button",{"onclick":{"h":["n","pick"]},"aria-current":{"h":["n","on"]},"style":{"m":["flex: 1; border: none; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-family: inherit; font-size: 12px; cursor: pointer; ",["n","style"],""]}},[["span",{"style":{"m":["width: 56px; height: 30px; border-radius: 15px; display: flex; align-items: center; justify-content: center; position: relative; ",["n","pill"],""]}},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":{"h":["n","icon"]}},[]]]],["?",["n","dot"],[["span",{"aria-label":"반납·찾기 기한이 가까운 책이 있어요","style":"position: absolute; top: 2px; right: 10px; width: 8px; height: 8px; border-radius: 4px; background: #F04452; border: 1.5px solid #FFFFFF"},[]]]]]],["~",["",["n","label"],""]]]]]],["div",{"style":"width: 76px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-left: 1px solid #F2F4F6"},[["button",{"onclick":{"h":["openScan"]},"aria-label":"바코드 찍기","style":"width: 60px; height: 50px; border-radius: 14px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 11px; font-weight: 700; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; box-shadow: 0 2px 8px rgba(12,166,120,.3); cursor: pointer"},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2M7 8v8M10 8v8M14 8v8M17 8v8"},[]]]],"바코드"]]]]]],["?",["filtOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end; z-index: 6"},[["button",{"onclick":{"h":["filtDone"]},"aria-label":"닫기","style":"flex-grow: 1; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; border-radius: 20px 20px 0 0; padding: 16px 16px 20px; display: flex; flex-direction: column; gap: 10px; max-height: 80dvh; overflow-y: auto"},[["div",{"style":"font-size: 18px; font-weight: 700"},["어떤 책을 볼까요"]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968"},["분류"]],["?",["hasSubs"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["div",{"style":"flex-grow: 1; min-width: 0; display: flex; gap: 6px; flex-wrap: wrap"},[["*",["subs"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex-shrink: 0; height: 38px; padding: 0 14px; border-radius: 19px; font-family: inherit; font-size: 14px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["?",["showScope"],[["button",{"onclick":{"h":["scopeGo"]},"style":"flex-shrink: 0; height: 38px; padding: 0 4px 0 8px; border: none; background: transparent; font-family: inherit; font-size: 13px; color: #4E5968; display: flex; align-items: center; gap: 2px; cursor: pointer"},[["~",["",["scopeLabel"],""]],["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M9 18l6-6-6-6"},[]]]]]]]]]]]],["?",["hasSeg"],[["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; background: #F2F4F6; border-radius: 10px; padding: 3px"},[["*",["segs"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 36px; border-radius: 8px; border: none; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["?",["hasSubs2"],[["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; padding-top: 4px"},["베스트 안에서"]]]],["?",["hasSubs2"],[["div",{"style":"display: flex; gap: 6px; flex-wrap: wrap"},[["*",["subs2"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex-shrink: 0; height: 34px; padding: 0 12px; border-radius: 8px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["?",["hasLevels"],[["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; padding-top: 4px"},["레벨 (여러 개 고를 수 있어요)"]]]],["?",["hasLevels"],[["div",{"style":"display: flex; gap: 5px; align-items: center"},[["*",["lvBtns"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex: 1; min-width: 0; height: 36px; padding: 0 2px; border-radius: 8px; font-family: inherit; font-size: 13px; white-space: nowrap; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["?",["lvMoreOpen"],[["div",{"style":"display: flex; gap: 5px; align-items: center; background: #F2F4F6; border-radius: 10px; padding: 5px"},[["*",["lvMore"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["flex: 1; min-width: 0; height: 34px; border-radius: 8px; font-family: inherit; font-size: 13px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]]]],["button",{"onclick":{"h":["filtDone"]},"style":"height: 48px; margin-top: 6px; border-radius: 12px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 16px; font-weight: 700; cursor: pointer"},["다 골랐어요"]]]]]]]],["?",["askOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["closeSheet"]},"aria-label":"닫기","style":"flex-grow: 1; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; border-radius: 20px 20px 0 0; padding: 16px 16px 24px; display: flex; flex-direction: column; gap: 12px"},[["div",{"style":"font-size: 18px; font-weight: 700; line-height: 1.35"},[["~",["",["askTitle"],""]]]],["div",{"style":"font-size: 14px; color: #4E5968"},["대략 몇 쪽인지 고르거나 [직접 입력]으로 넣어 주세요. 한 번 정하면 이 책은 계속 그 쪽수로 기록돼요."]],["div",{"style":"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px"},[["*",["askOptions"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":"height: 48px; border-radius: 10px; border: none; background: #F2F4F6; font-family: inherit; font-size: 15px; font-weight: 700; color: #191F28; cursor: pointer"},[["~",["",["o","label"],""]]]]]],["button",{"onclick":{"h":["askCustomToggle"]},"aria-expanded":{"h":["askCustomOpen"]},"style":{"m":["height: 48px; border-radius: 10px; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; ",["askCustomStyle"],""]}},["직접 입력"]]]],["?",["askCustomOpen"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["div",{"style":"flex-grow: 1; height: 48px; border: 1.5px solid #0CA678; border-radius: 10px; display: flex; align-items: center; padding: 0 12px; gap: 4px; box-sizing: border-box"},[["input",{"id":"ask-custom-pg","type":"text","inputmode":"numeric","value":{"h":["askCustomN"]},"onchange":{"h":["askCustomInput"]},"placeholder":"예: 96","aria-label":"책 쪽수 직접 입력","style":"flex-grow: 1; min-width: 0; border: none; background: transparent; font-family: inherit; font-size: 18px; font-weight: 700; color: #191F28; padding: 0"},[]],["span",{"style":"font-size: 15px; color: #8B95A1"},["쪽"]]]],["button",{"onclick":{"h":["askCustomGo"]},"style":"height: 48px; padding: 0 14px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; white-space: nowrap"},[["~",["",["askCustomLabel"],""]]]]]],["?",["askCustomErr"],[["div",{"role":"alert","style":"font-size: 13px; color: #E03131"},[["~",["",["askCustomErr"],""]]]]]]]],["button",{"onclick":{"h":["askSkip"]},"style":"height: 44px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #4E5968; text-decoration: underline; cursor: pointer"},["쪽수 없이 읽음만 체크"]]]]]]]],["?",["manualOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["closeSheet"]},"aria-label":"닫기","style":"flex-grow: 1; min-height: 40px; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; border-radius: 20px 20px 0 0; padding: 16px 16px 24px; display: flex; flex-direction: column; gap: 10px"},[["div",{"style":"display: flex; align-items: baseline; gap: 8px"},[["span",{"style":"font-size: 18px; font-weight: 700"},["찾기 · 직접 입력"]],["span",{"style":"font-size: 12px; color: #8B95A1"},["바코드가 안 될 때"]]]],["?",["mIsbnNote"],[["div",{"style":"font-size: 14px; line-height: 1.5; color: #087F5B; background: #E6F8F1; border-radius: 10px; padding: 10px 12px"},[["~",["",["mIsbnNote"],""]]]],["?",["mLookNote"],[["div",{"style":"font-size: 11px; line-height: 1.45; color: #8B95A1; padding: 0 4px; word-break: break-all"},[["~",["",["mLookNote"],""]]]]]],["button",{"onclick":{"h":["mIsbnBack"]},"style":"align-self: flex-start; height: 36px; padding: 0 12px; border-radius: 18px; border: none; background: #F2F4F6; color: #4E5968; font-family: inherit; font-size: 13px; cursor: pointer"},["‹ 바코드 다시 찍기"]]]],["?",["mHasCands"],[["div",{"style":"display: flex; flex-direction: column; border: 1px solid #B2F2DB; border-radius: 12px"},[["*",["mCands"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":"min-height: 52px; border: none; border-bottom: 1px solid #F2F4F6; background: #FFFFFF; text-align: left; padding: 6px 12px; font-family: inherit; display: flex; flex-direction: column; justify-content: center; gap: 2px; cursor: pointer"},[["span",{"style":"font-size: 15px; font-weight: 700; color: #191F28"},[["~",["",["o","label"],""]]]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["o","sub"],""]]]]]]]]]],["div",{"style":"font-size: 12px; color: #8B95A1"},["목록에 없으면 아래에 제목을 쳐서 찾아요"]]]],["label",{"for":"m-title","style":"font-size: 13px; font-weight: 700; color: #4E5968"},["책 제목 또는 ISBN 번호 ",["span",{"style":"font-weight: 400; color: #8B95A1"},["(제목은 일부만 쳐도 찾아요)"]]]],["input",{"id":"m-title","type":"text","value":{"h":["mTitle"]},"onchange":{"h":["onTitle"]},"placeholder":"예: Piggies, 꽁꽁꽁, 9788954926379","style":"height: 48px; border-radius: 10px; border: 1px solid #C4CAD0; padding: 0 12px; font-family: inherit; font-size: 16px; color: #191F28; box-sizing: border-box; width: 100%"},[]],["?",["mTypedIsbn"],[["button",{"onclick":{"h":["mTypedGo"]},"style":"height: 48px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},[["~",["ISBN ",["mTypedIsbn"]," 으로 찾기"]]]]]],["?",["mErr"],[["div",{"style":"font-size: 13px; color: #F04452"},[["~",["",["mErr"],""]]]]]],["?",["mHasSugs"],[["div",{"style":"font-size: 12px; color: #8B95A1"},["잠수네 책에서 찾았어요 · 누르면 책 정보가 떠요"]],["div",{"style":"display: flex; flex-direction: column; border: none; border-radius: 16px"},[["*",["mSugs"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":"min-height: 52px; border: none; border-bottom: 1px solid #F2F4F6; background: #FFFFFF; text-align: left; padding: 6px 12px; font-family: inherit; display: flex; flex-direction: column; justify-content: center; gap: 2px; cursor: pointer"},[["span",{"style":"font-size: 15px; font-weight: 700; color: #191F28"},[["~",["",["o","label"],""]]]],["span",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["o","sub"],""]]]]]]]]]],["button",{"onclick":{"h":["mExpandGo"]},"style":"height: 40px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #087F5B; font-weight: 700; cursor: pointer"},["찾는 책이 없어요 · 이 제목으로 직접 넣기"]]]],["?",["mShowFields"],[["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px"},[["*",["mLangs"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 44px; border-radius: 10px; font-family: inherit; font-size: 15px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]],["label",{"for":"m-pages","style":"font-size: 13px; font-weight: 700; color: #4E5968"},["쪽수 ",["span",{"style":"font-weight: 400; color: #8B95A1"},["(모르면 비워 두세요)"]]]],["input",{"id":"m-pages","type":"number","min":"1","value":{"h":["mPages"]},"onchange":{"h":["onPages"]},"placeholder":"예: 32","style":"height: 48px; border-radius: 10px; border: 1px solid #C4CAD0; padding: 0 12px; font-family: inherit; font-size: 16px; color: #191F28; box-sizing: border-box; width: 100%"},[]],["?",["mIsEn"],[["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968"},["레벨 ",["span",{"style":"font-weight: 400; color: #8B95A1"},["(아는 경우만)"]]]],["div",{"style":"display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px"},[["*",["mLevels"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 40px; border-radius: 10px; font-family: inherit; font-size: 14px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968; padding-top: 2px"},["언제 읽었나요?"]],["div",{"style":"display: flex; gap: 6px; flex-wrap: wrap"},[["*",["mDays"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 40px; padding: 0 14px; border-radius: 20px; font-family: inherit; font-size: 14px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]],["label",{"style":{"m":["position: relative; height: 40px; padding: 0 12px; border-radius: 20px; display: flex; align-items: center; gap: 4px; font-size: 14px; box-sizing: border-box; cursor: pointer; ",["mCalStyle"],""]}},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["rect",{"x":"3","y":"5","width":"18","height":"16","rx":"2"},[]],["path",{"d":"M3 10h18M8 3v4M16 3v4"},[]]]],["~",["",["mCalLabel"],""]],["input",{"id":"m-date","type":"date","value":{"h":["mDateIso"]},"max":{"h":["mDateMax"]},"onchange":{"h":["mDateChange"]},"onclick":{"h":["mCalOpen"]},"aria-label":"달력에서 읽은 날짜 고르기","style":"position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; opacity: 0; border: none; cursor: pointer"},[]]]]]],["div",{"style":"display: flex; flex-direction: column; gap: 6px; padding-top: 2px"},[["button",{"onclick":{"h":["mPagesGo"]},"style":"height: 38px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},["읽은 쪽수 기록"]],["button",{"onclick":{"h":["mSaveRead"]},"style":"height: 36px; border-radius: 10px; border: 1.5px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer"},[["~",["",["mReadLabel"],""]]]],["button",{"onclick":{"h":["mSaveTodo"]},"style":"height: 36px; border-radius: 10px; border: none; background: #F2F4F6; color: #4E5968; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer"},["읽을 책에 담기"]]]]]]]]]]]],["?",["datesOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["dDone"]},"aria-label":"닫기","style":"flex-grow: 1; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; border-radius: 20px 20px 0 0; padding: 16px 16px 24px; display: flex; flex-direction: column; gap: 8px"},[["div",{"style":"font-size: 18px; font-weight: 700; line-height: 1.35"},[["~",["",["dTitle"],""]]]],["div",{"style":"font-size: 13px; color: #4E5968; line-height: 1.45"},["날짜를 누르면 달력이 떠요. 날짜를 바꾸면 그날 쪽수 기록도 같이 옮겨져요."]],["*",["dRows"],"r",[["div",{"style":"display: flex; align-items: center; gap: 8px; min-height: 56px; border-bottom: 1px solid #F2F4F6"},[["label",{"for":{"h":["r","inputId"]},"style":"width: 56px; font-size: 14px; color: #4E5968; flex-shrink: 0"},[["~",["",["r","nth"],""]]]],["input",{"id":{"h":["r","inputId"]},"type":"date","value":{"h":["r","iso"]},"max":{"h":["r","max"]},"onchange":{"h":["r","change"]},"style":"flex-grow: 1; min-width: 0; height: 44px; border-radius: 10px; border: 1px solid #C4CAD0; padding: 0 10px; font-family: inherit; font-size: 16px; color: #191F28; box-sizing: border-box"},[]],["button",{"onclick":{"h":["r","del"]},"aria-label":{"h":["r","delLabel"]},"style":"width: 44px; height: 44px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"#8B95A1","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"},[]]]]]]]]]],["button",{"onclick":{"h":["dDone"]},"style":"height: 52px; margin-top: 6px; border-radius: 12px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 16px; font-weight: 700; cursor: pointer"},["다 고쳤어요"]]]]]]]],["?",["scanOpen"],[["div",{"style":"position: absolute; inset: 0; background: #101013; color: #FFFFFF; display: flex; flex-direction: column"},[["div",{"style":"display: flex; align-items: center; padding: 8px 8px 4px 16px"},[["span",{"style":"font-size: 17px; font-weight: 700; flex-grow: 1"},["바코드 찍기"]],["?",["scanCountText"],[["span",{"style":"font-size: 13px; font-weight: 700; color: #63E6BE; margin-right: 4px"},[["~",["",["scanCountText"],""]]]]]],["button",{"onclick":{"h":["closeScan"]},"aria-label":"바코드 찍기 닫기","style":"width: 44px; height: 44px; border: none; background: transparent; color: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer"},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["path",{"d":"M18 6L6 18M6 6l12 12"},[]]]]]]]],["div",{"style":"padding: 0 16px; font-size: 13px; color: #B0B8C1"},["바코드나 ISBN 숫자 글자를 읽을 수 있어요"]],["div",{"onclick":{"h":["scanTap"]},"style":"flex-grow: 1; margin: 10px 16px 0; border-radius: 16px; background: #26262C; position: relative; display: flex; align-items: center; justify-content: center; min-height: 200px; overflow: hidden"},[["video",{"ref":{"h":["videoRef"]},"playsinline":"playsinline","muted":"muted","style":"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"},[]],["div",{"data-scanbox":"1","style":"width: 240px; height: 120px; border: 3px solid #63E6BE; border-radius: 12px; position: relative; transition: border-color 0.15s"},[["div",{"style":"position: absolute; left: 12px; right: 12px; top: 58px; height: 2px; background: #F87171"},[]]]],["div",{"data-zoom":"1","style":"display: none"},[]]]],["div",{"style":"padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 8px; position: relative"},[["div",{"aria-live":"polite","style":"font-size: 15px; font-weight: 700; color: #E5E7EB; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; height: 22px"},[["~",["",["scanStatus"],""]]]],["button",{"onclick":{"h":["openManual"]},"style":"height: 44px; border: none; background: transparent; color: #63E6BE; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},["안 찍혀요 · 제목이나 ISBN 번호로 찾기"]],["?",["scanToastShow"],[["div",{"style":"position: absolute; left: 12px; right: 12px; bottom: 12px; background: #FFFFFF; color: #191F28; border-radius: 12px; padding: 4px 4px 4px 14px; display: flex; align-items: center; gap: 8px"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"#0CA678","stroke-width":"2.5","aria-hidden":"true","style":"flex-shrink: 0"},[["path",{"d":"M20 6L9 17l-5-5"},[]]]],["span",{"style":"flex-grow: 1; font-size: 14px; line-height: 1.4; padding: 8px 0"},[["~",["",["toastText"],""]]]],["button",{"onclick":{"h":["undo"]},"style":"height: 44px; padding: 0 12px; border: none; background: transparent; color: #087F5B; font-family: inherit; font-size: 14px; font-weight: 700; flex-shrink: 0; cursor: pointer"},["되돌리기"]]]]]]]]]]]],["?",["resOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(10,12,11,0.45)"},[["button",{"onclick":{"h":["resClose"]},"aria-label":"책 정보 닫기","style":"width: 100%; height: 100%; border: none; background: transparent; cursor: pointer"},[]]]],["div",{"style":"position: absolute; left: 0; right: 0; bottom: 0; max-height: 640px; overflow-y: auto; background: #FFFFFF; color: #191F28; border-radius: 20px 20px 0 0; padding: 10px 16px 20px; display: flex; flex-direction: column; gap: 9px; box-sizing: border-box"},[["div",{"style":"align-self: center; width: 40px; height: 4px; border-radius: 2px; background: #D1D6DB"},[]],["div",{"style":"display: flex; align-items: flex-start; gap: 8px"},[["div",{"style":"flex-grow: 1; min-width: 0; font-size: 20px; font-weight: 700; line-height: 1.3; padding-top: 6px"},[["~",["",["rTitle"],""]]]],["button",{"onclick":{"h":["resClose"]},"aria-label":{"h":["rCloseLabel"]},"style":"flex-shrink: 0; height: 40px; padding: 0 14px 0 10px; border-radius: 20px; border: none; background: #F2F4F6; color: #191F28; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]],["~",["",["rCloseText"],""]]]]]],["div",{"style":"font-size: 14px; color: #4E5968; line-height: 1.45"},[["~",["",["rSub"],""]]]],["?",["rLvNote"],[["div",{"style":"display: flex; align-items: center; gap: 4px 8px; flex-wrap: wrap"},[["span",{"style":{"h":["rLvNoteStyle"]}},[["~",["",["rLvNote"],""]]]],["button",{"onclick":{"h":["rLvToggle"]},"aria-expanded":{"h":["rLvOpen"]},"style":"height: 32px; padding: 0 10px; border-radius: 8px; border: 1.5px solid #D1D6DB; background: #FFFFFF; color: #191F28; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap"},["레벨 고치기"]]]],["?",["rLvOpen"],[["div",{"style":"display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px"},[["*",["rLvOpts"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":{"m":["height: 38px; border-radius: 8px; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]]]],["?",["rX"],[["div",{"style":"font-size: 13px; color: #4E5968"},[["~",["",["rX"],""]]]]]],["?",["rBadge"],[["div",{"style":{"h":["rBadgeStyle"]}},[["~",["",["rBadge"],""]]]]]],["?",["rHow"],[["div",{"style":{"h":["rHowStyle"]}},[["~",["",["rHow"],""]]]]]],["?",["rHist"],[["div",{"style":{"m":["font-size: 15px; font-weight: 700; color: ",["rHistColor"],""]}},[["~",["",["rHist"],""]]]]]],["?",["rHasProg"],[["div",{"style":"background: #F0FBF6; border-radius: 10px; padding: 8px 12px; display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; justify-content: space-between; gap: 8px; font-size: 13px; color: #087F5B"},[["span",{"style":"font-weight: 700"},[["~",["",["rProgHead"],""]]]],["span",{},[["~",["",["rProgNum"],""]]]]]],["?",["rProgHasBar"],[["div",{"style":"height: 6px; border-radius: 3px; background: #D3EDE3; overflow: hidden"},[["div",{"style":{"h":["rProgBar"]}},[]]]]]]]]]],["?",["rHasChips"],[["div",{"style":"display: flex; flex-wrap: wrap; gap: 4px"},[["*",["rChips"],"x",[["span",{"style":{"h":["x","style"]}},[["~",["",["x","text"],""]]]]]]]],["?",["rHasCalls"],[["div",{"style":"display: flex; flex-direction: column; gap: 4px; padding: 6px 8px; background: #F0FBF6; border-radius: 8px"},[["*",["rCalls"],"c",[["div",{"style":"display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap"},[["span",{"style":"font-size: 13px; color: #4E5968; min-width: 30px"},[["~",["",["c","lib"],""]]]],["span",{"style":"font-size: 16px; font-weight: 700; color: #087F5B"},[["~",["",["c","cn"],""]]]],["span",{"style":{"h":["c","stStyle"]}},[["~",["",["c","st"],""]]]]]]]]]]]],["?",["rCallMsg"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["rCallMsg"],""]]]]]],["div",{"style":"font-size: 11px; color: #C4CAD0"},[["~",["",["rChipNote"],""]]]]]],["?",["rShowLang"],[["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968"},["어떤 책인가요?"]],["div",{"style":"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px"},[["*",["rLangs"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 44px; border-radius: 10px; font-family: inherit; font-size: 15px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]]]]]],["?",["rShowPages"],[["div",{"style":"font-size: 14px; color: #4E5968"},["쪽수 정보가 없어요. 대략 몇 쪽인지 누르거나 [직접 입력]으로 넣으면 바로 기록돼요."]],["div",{"style":"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"},[["*",["rPageOpts"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":"height: 44px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},[["~",["",["o","label"],""]]]]]],["button",{"onclick":{"h":["rCustomToggle"]},"aria-expanded":{"h":["rCustomOpen"]},"style":{"m":["height: 44px; border-radius: 10px; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; ",["rCustomStyle"],""]}},["직접 입력"]]]],["?",["rCustomOpen"],[["div",{"style":"display: flex; gap: 6px; align-items: center"},[["div",{"style":"flex-grow: 1; height: 44px; border: 1.5px solid #0CA678; border-radius: 10px; display: flex; align-items: center; padding: 0 12px; gap: 4px; box-sizing: border-box"},[["input",{"id":"r-custom-pg","type":"text","inputmode":"numeric","value":{"h":["rCustomN"]},"onchange":{"h":["rCustomInput"]},"placeholder":"예: 96","aria-label":"책 쪽수 직접 입력","style":"flex-grow: 1; min-width: 0; border: none; background: transparent; font-family: inherit; font-size: 18px; font-weight: 700; color: #191F28; padding: 0"},[]],["span",{"style":"font-size: 15px; color: #8B95A1"},["쪽"]]]],["button",{"onclick":{"h":["rCustomGo"]},"style":"height: 44px; padding: 0 14px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; white-space: nowrap"},[["~",["",["rCustomLabel"],""]]]]]],["?",["rCustomErr"],[["div",{"role":"alert","style":"font-size: 13px; color: #E03131"},[["~",["",["rCustomErr"],""]]]]]]]],["button",{"onclick":{"h":["rSkipPages"]},"style":"height: 40px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #4E5968; text-decoration: underline; cursor: pointer"},["쪽수 없이 기록"]]]],["?",["rLoanShow"],[["button",{"onclick":{"h":["rLoanGo"]},"style":{"m":["height: 46px; border-radius: 12px; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; ",["rLoanStyle"],""]}},[["~",["",["rLoanLabel"],""]]]]]],["?",["rRelink"],[["button",{"onclick":{"h":["rRelinkGo"]},"style":"height: 40px; border: none; background: transparent; color: #8B95A1; font-family: inherit; font-size: 14px; text-decoration: underline; cursor: pointer"},["이 책이 아니에요 · 다시 고르기"]]]],["?",["rShowBtn"],[["div",{"style":"position: sticky; bottom: -20px; margin: 2px -16px -20px; padding: 10px 16px 20px; background: #FFFFFF; border-top: 1px solid #F2F4F6; display: flex; flex-direction: column; gap: 8px; z-index: 1"},[["button",{"onclick":{"h":["rBtn"]},"style":"height: 56px; border-radius: 14px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 18px; font-weight: 700; cursor: pointer"},[["~",["",["rBtnLabel"],""]]]],["button",{"onclick":{"h":["rPgGo"]},"style":"height: 40px; border-radius: 10px; border: 1.5px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer"},[["~",["",["rPgLabel"],""]]]]]]]]]]]]]],["?",["edOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["edClose"]},"aria-label":"기록 고치기 닫기","style":"flex-grow: 1; min-height: 40px; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; color: #191F28; border-radius: 20px 20px 0 0; padding: 12px 16px 20px; display: flex; flex-direction: column; gap: 10px; max-height: 88vh; overflow-y: auto; box-sizing: border-box"},[["div",{"style":"align-self: center; width: 40px; height: 4px; border-radius: 2px; background: #D1D6DB"},[]],["div",{"style":"display: flex; align-items: flex-start; gap: 8px"},[["div",{"style":"flex-grow: 1; min-width: 0"},[["div",{"style":"font-size: 18px; font-weight: 700; line-height: 1.35"},["기록 고치기"]],["div",{"style":"font-size: 13px; color: #4E5968; margin-top: 2px"},[["~",["",["edSub"],""]]]]]],["button",{"onclick":{"h":["edClose"]},"aria-label":"기록 고치기 취소","style":"flex-shrink: 0; height: 40px; padding: 0 14px 0 10px; border-radius: 20px; border: none; background: #F2F4F6; color: #191F28; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]],"닫기"]]]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968"},[["~",["",["edDateLabel"],""]]]],["div",{"style":"display: flex; gap: 6px; flex-wrap: wrap"},[["*",["edDays"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 40px; padding: 0 14px; border-radius: 20px; font-family: inherit; font-size: 14px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]],["label",{"style":{"m":["position: relative; height: 40px; padding: 0 12px; border-radius: 20px; display: flex; align-items: center; gap: 4px; font-size: 14px; box-sizing: border-box; cursor: pointer; ",["edCalStyle"],""]}},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["rect",{"x":"3","y":"5","width":"18","height":"16","rx":"2"},[]],["path",{"d":"M3 10h18M8 3v4M16 3v4"},[]]]],["~",["",["edCalLabel"],""]],["input",{"id":"ed-date","type":"date","value":{"h":["edDateIso"]},"max":{"h":["edDateMax"]},"onchange":{"h":["edDateChange"]},"onclick":{"h":["edCalOpen"]},"aria-label":"달력에서 날짜 고르기","style":"position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; opacity: 0; border: none; cursor: pointer"},[]]]]]],["label",{"for":"ed-n","style":"font-size: 13px; font-weight: 700; color: #4E5968"},[["~",["",["edNumLabel"],""]]]],["div",{"style":"display: flex; align-items: center; gap: 8px"},[["button",{"onclick":{"h":["edMinus"]},"aria-label":{"h":["edMinusLabel"]},"style":"width: 44px; height: 44px; border-radius: 22px; border: 1px solid #D1D6DB; background: #FFFFFF; font-family: inherit; font-size: 20px; color: #4E5968; cursor: pointer"},["−"]],["div",{"style":"flex-grow: 1; height: 46px; border: 1.5px solid #0CA678; border-radius: 10px; display: flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box"},[["input",{"id":"ed-n","type":"text","inputmode":"numeric","value":{"h":["edN"]},"onchange":{"h":["edInput"]},"style":"width: 72px; border: none; background: transparent; text-align: right; font-family: inherit; font-size: 22px; font-weight: 700; color: #191F28; padding: 0"},[]],["span",{"style":"font-size: 15px; color: #8B95A1"},[["~",["",["edUnit"],""]]]]]],["button",{"onclick":{"h":["edPlus"]},"aria-label":{"h":["edPlusLabel"]},"style":"width: 44px; height: 44px; border-radius: 22px; border: 1px solid #D1D6DB; background: #FFFFFF; font-family: inherit; font-size: 20px; color: #4E5968; cursor: pointer"},["+"]]]],["?",["edNote"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["edNote"],""]]]]]],["?",["edErr"],[["div",{"role":"alert","style":"font-size: 13px; color: #E03131"},[["~",["",["edErr"],""]]]]]],["button",{"onclick":{"h":["edSave"]},"style":"height: 50px; margin-top: 2px; border-radius: 12px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 17px; font-weight: 700; cursor: pointer"},["고친 대로 저장"]]]]]]]],["?",["pgOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["pgClose"]},"aria-label":"쪽수 넣기 닫기","style":"flex-grow: 1; min-height: 40px; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; color: #191F28; border-radius: 20px 20px 0 0; padding: 12px 16px 20px; display: flex; flex-direction: column; gap: 10px; max-height: 88vh; overflow-y: auto; box-sizing: border-box"},[["div",{"style":"align-self: center; width: 40px; height: 4px; border-radius: 2px; background: #D1D6DB"},[]],["div",{},[["div",{"style":"font-size: 18px; font-weight: 700; line-height: 1.35"},[["~",["",["pgTitle"],""]]]],["div",{"style":"font-size: 13px; color: #4E5968; margin-top: 2px"},[["~",["",["pgSub"],""]]]]]],["div",{"style":"background: #F0FBF6; border-radius: 10px; padding: 8px 12px; display: flex; flex-direction: column; gap: 6px"},[["div",{"style":"display: flex; justify-content: space-between; gap: 8px; font-size: 13px; color: #087F5B"},[["span",{"style":"font-weight: 700"},[["~",["",["pgHead"],""]]]],["span",{},[["~",["",["pgNum"],""]]]]]],["?",["pgHasBar"],[["div",{"style":"height: 8px; border-radius: 4px; background: #D3EDE3; overflow: hidden; display: flex"},[["div",{"style":{"h":["pgBarDone"]}},[]],["div",{"style":{"h":["pgBarAdd"]}},[]]]]]]]],["div",{"style":"font-size: 13px; font-weight: 700; color: #4E5968"},["언제 읽었나요?"]],["div",{"style":"display: flex; gap: 6px; flex-wrap: wrap"},[["*",["pgDays"],"o",[["button",{"onclick":{"h":["o","pick"]},"aria-pressed":{"h":["o","on"]},"style":{"m":["height: 40px; padding: 0 14px; border-radius: 20px; font-family: inherit; font-size: 14px; cursor: pointer; ",["o","style"],""]}},[["~",["",["o","label"],""]]]]]],["label",{"style":{"m":["position: relative; height: 40px; padding: 0 12px; border-radius: 20px; display: flex; align-items: center; gap: 4px; font-size: 14px; box-sizing: border-box; cursor: pointer; ",["pgCalStyle"],""]}},[["svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},[["rect",{"x":"3","y":"5","width":"18","height":"16","rx":"2"},[]],["path",{"d":"M3 10h18M8 3v4M16 3v4"},[]]]],["~",["",["pgCalLabel"],""]],["input",{"id":"pg-date","type":"date","value":{"h":["pgDateIso"]},"max":{"h":["pgDateMax"]},"onchange":{"h":["pgDateChange"]},"onclick":{"h":["pgCalOpen"]},"aria-label":"달력에서 읽은 날짜 고르기","style":"position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; opacity: 0; border: none; cursor: pointer"},[]]]]]],["label",{"for":"pg-n","style":"font-size: 13px; font-weight: 700; color: #4E5968"},["몇 쪽 읽었나요?"]],["div",{"style":"display: flex; align-items: center; gap: 8px"},[["button",{"onclick":{"h":["pgMinus"]},"aria-label":"1쪽 빼기","style":"width: 44px; height: 44px; border-radius: 22px; border: 1px solid #D1D6DB; background: #FFFFFF; font-family: inherit; font-size: 20px; color: #4E5968; cursor: pointer"},["−"]],["div",{"style":"flex-grow: 1; height: 46px; border: 1.5px solid #0CA678; border-radius: 10px; display: flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box"},[["input",{"id":"pg-n","type":"text","inputmode":"numeric","value":{"h":["pgN"]},"onchange":{"h":["pgInput"]},"style":"width: 72px; border: none; background: transparent; text-align: right; font-family: inherit; font-size: 22px; font-weight: 700; color: #191F28; padding: 0"},[]],["span",{"style":"font-size: 15px; color: #8B95A1"},["쪽"]]]],["button",{"onclick":{"h":["pgPlus"]},"aria-label":"1쪽 더하기","style":"width: 44px; height: 44px; border-radius: 22px; border: 1px solid #D1D6DB; background: #FFFFFF; font-family: inherit; font-size: 20px; color: #4E5968; cursor: pointer"},["+"]]]],["?",["pgNote"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["pgNote"],""]]]]]],["?",["pgErr"],[["div",{"role":"alert","style":"font-size: 13px; color: #E03131"},[["~",["",["pgErr"],""]]]]]],["button",{"onclick":{"h":["pgMain"]},"style":"height: 46px; margin-top: 2px; border-radius: 12px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 16px; font-weight: 700; cursor: pointer"},[["~",["",["pgMainLabel"],""]]]],["?",["pgHasAlt"],[["button",{"onclick":{"h":["pgAlt"]},"style":"height: 40px; border-radius: 12px; border: 1.5px solid #0CA678; background: #FFFFFF; color: #087F5B; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"},[["~",["",["pgAltLabel"],""]]]]]],["div",{"style":"display: flex; justify-content: center; gap: 16px"},[["?",["pgCanStop"],[["button",{"onclick":{"h":["pgStop"]},"style":"height: 36px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #8B95A1; text-decoration: underline; cursor: pointer"},["그만 읽기 (읽은 쪽수는 남아요)"]]]]]]]]]]]],["?",["volOpen"],[["div",{"style":"position: absolute; inset: 0; background: rgba(20,24,22,0.45); display: flex; flex-direction: column; justify-content: flex-end"},[["button",{"onclick":{"h":["volClose"]},"aria-label":"닫기","style":"flex-grow: 1; min-height: 40px; border: none; background: transparent; cursor: pointer"},[]],["div",{"style":"background: #FFFFFF; border-radius: 20px 20px 0 0; padding: 16px 16px 24px; display: flex; flex-direction: column; gap: 10px; max-height: 82vh; overflow-y: auto; box-sizing: border-box"},[["div",{"style":"font-size: 18px; font-weight: 700; line-height: 1.35"},[["~",["",["volTitle"],""]]]],["div",{"style":"font-size: 13px; line-height: 1.5; color: #4E5968"},["시리즈 전체가 아니라 읽은 권으로 기록해요. 시리즈 줄에는 읽은 권 수가 붙어요."]],["div",{"style":"display: flex; gap: 8px"},[["input",{"id":"vol-title","type":"text","value":{"h":["volQ"]},"onchange":{"h":["volInput"]},"placeholder":"권 제목 (일부만 쳐도 찾아요)","style":"flex-grow: 1; min-width: 0; height: 48px; border-radius: 10px; border: 1px solid #C4CAD0; padding: 0 12px; font-family: inherit; font-size: 16px; color: #191F28; box-sizing: border-box"},[]],["button",{"onclick":{"h":["volGo"]},"style":"height: 48px; padding: 0 14px; border-radius: 10px; border: none; background: #0CA678; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; white-space: nowrap"},["이 제목으로 기록"]]]],["?",["volHasList"],[["div",{"style":"font-size: 12px; color: #8B95A1"},[["~",["",["volListNote"],""]]]],["div",{"style":"display: flex; flex-direction: column; border: 1px solid #B2F2DB; border-radius: 12px; overflow: hidden"},[["*",["volList"],"o",[["button",{"onclick":{"h":["o","pick"]},"style":"min-height: 48px; border: none; border-bottom: 1px solid #F2F4F6; background: #FFFFFF; text-align: left; padding: 6px 12px; font-family: inherit; display: flex; flex-direction: column; justify-content: center; gap: 2px; cursor: pointer"},[["span",{"style":"font-size: 15px; font-weight: 700; color: #191F28"},[["~",["",["o","label"],""]]]],["span",{"style":"font-size: 12px; color: #087F5B"},[["~",["",["o","sub"],""]]]]]]]]]]]],["button",{"onclick":{"h":["volWhole"]},"style":"height: 44px; border: none; background: transparent; font-family: inherit; font-size: 14px; color: #4E5968; text-decoration: underline; cursor: pointer"},["권 제목을 모르면 시리즈로 기록"]]]]]]]]];
// ---- 화면 틀(템플릿) → Preact 그리기
const TYPED_INPUT = { text: 1, number: 1, search: 1, email: 1, tel: 1, url: 1, password: 1, range: 1 };
function pv(L, p) { let x = L[p[0]]; for (let i = 1; i < p.length && x != null; i++) x = x[p[i]]; return x; }
function ps(x) { return x == null || x === false ? '' : String(x); }
function joinParts(parts, L) { let s = ''; for (let i = 0; i < parts.length; i++) s += i % 2 ? ps(pv(L, parts[i])) : parts[i]; return s; }
function attrOf(a, L) { return typeof a === 'string' ? a : a.h ? pv(L, a.h) : joinParts(a.m, L); }
function kidsOf(list, L) { const out = new Array(list.length); for (let i = 0; i < list.length; i++) out[i] = nodeOf(list[i], L); return out; }
function nodeOf(n, L) {
  if (typeof n === 'string') return n;
  const t = n[0];
  if (t === '~') return joinParts(n[1], L);
  // 조건·반복은 항상 한 칸(Fragment)을 차지해서 옆 요소가 밀리지 않게
  if (t === '?') return h(Fragment, null, pv(L, n[1]) ? kidsOf(n[2], L) : null);
  if (t === '*') {
    const arr = pv(L, n[1]) || [];
    return h(Fragment, null, arr.map((it, i) => { const L2 = Object.create(L); L2[n[2]] = it; return h(Fragment, { key: i }, kidsOf(n[3], L2)); }));
  }
  const A = n[1], props = {};
  for (const k in A) {
    const v = attrOf(A[k], L);
    if (k === 'onclick') props.onClick = v;
    else if (k === 'onchange') {
      const typ = typeof A.type === 'string' ? A.type : 'text';
      props[t === 'textarea' || (t === 'input' && TYPED_INPUT[typ]) ? 'onInput' : 'onChange'] = v;
    } else if (k.startsWith('aria-')) { if (v != null && v !== '') props[k] = String(v); }
    else if (k === 'value') props.value = v == null ? '' : v;
    else props[k] = v;
  }
  return h(t, props, kidsOf(n[2], L));
}

// ---- 화면 논리의 바탕 (setState는 바로 반영, 그리기는 모아서)
class DCLogic {
  constructor(props) { this.props = props; this.state = {}; }
  setState(p) {
    const prev = this.state;
    this.state = Object.assign({}, prev, typeof p === 'function' ? p(prev) : p);
    if (this.props.onChange) this.props.onChange(prev, this.state);
  }
}

class App extends PComponent {
  componentDidMount() { this.props.logic.props.redraw = () => this.forceUpdate(); }
  render() {
    let v;
    try { v = this.props.logic.renderVals(); }
    catch (e) { console.error(e); return h('div', { style: 'padding: 24px; font-size: 15px; line-height: 1.6' }, '화면을 그리다 문제가 생겼어요. 앱을 닫았다 다시 열어 주세요. (' + e.message + ')'); }
    return h(Fragment, null, kidsOf(TPL, v));
  }
}

const ACTS = [
  // name = 앱에 보이는 이름, store = 시트 '기록'의 항목 칸에 쓰는 이름 (예전 기록과 그대로 맞물리게 안 바꿈)
  { key: 'jip', name: '집듣', store: '집중듣기', color: '#0CA678', soft: '#E6F8F1', ink: '#087F5B', lv: 'en' },
  { key: 'video', name: '영상', store: '영상', color: '#3182F6', soft: '#E8F3FF', ink: '#1B64DA', lv: 'vd' },
  { key: 'audio', name: '음원', store: '음원 흘려듣기', color: '#8B5CF6', soft: '#F3EEFF', ink: '#6D28D9', lv: null },
  { key: 'read', name: '영책', store: '리딩', color: '#00A3D9', soft: '#E5F6FC', ink: '#0B78A3', lv: 'en' },
  { key: 'kor', name: '한책', store: '한글책 읽기', color: '#FF8A00', soft: '#FFF3E4', ink: '#D9480F', lv: null },
];
const QUICK = [5, 10, 30];
// 나눠 읽기: 날마다 읽은 쪽수 · 그만 읽기 — 시트 '읽음'에 같이 두되 출처 칸으로 구분 (다 읽은 기록이 아님)
const PART_SRC = '쪽수 기록', STOP_SRC = '그만 읽기';
function isPartRow(r) { const x = r ? String(r['출처'] == null ? '' : r['출처']) : ''; return x === PART_SRC || x === STOP_SRC; }
const LV = {
  en: ['J1', 'J2', 'J3', 'J4', 'J5', 'J6', 'J7', 'J8', 'J9', 'J10'],
  vd: ['JD1', 'JD2', 'JD3', 'JD4', 'JD5', 'JD6', 'JD7', 'JD8', 'JD9', 'JD10'],
};
const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
let TODAY = isoToday();
function pad2(n) { return ('0' + n).slice(-2); }
function isoOf(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function isoToday() { return isoOf(new Date()); }
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return isoOf(d); }
function fmtD(iso) { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); return (y !== +TODAY.slice(0, 4) ? y + '년 ' : '') + m + '월 ' + d + '일'; }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
const GRADES = ['초1', '초2', '초3', '초4', '초5', '초6'];
const LIBN = ['강북문화정보', '월계', '장위행복누림'];
const LIBS = ['강북', '월계', '장위'];
let DATA = null, BK = {}, ALL = [], EB_RANK = {}, TITLE_IDX = {}, ISM = {};
function initData(D) {
  DATA = D; BK = {}; EB_RANK = {}; TITLE_IDX = {};
  D.books.forEach((r) => {
    const b = { id: r[0], t: r[1], a: r[2], lv: r[3], rev: r[4], star: r[5], pg: r[6], lang: r[7] ? 'en' : 'ko', cat: r[8], ec: r[9], x: r[10], libs: [], sp: 0 };
    BK[b.id] = b;
    altKeys(b.t).forEach((k) => (TITLE_IDX[k] || (TITLE_IDX[k] = [])).push(b.id));
  });
  ALL = Object.values(BK);
  ISB = D.IS || {}; ISM = D.ISM || {}; OWN_V = D.OWN_V || ''; LIB_DATA = !!D.OWN; GBK = (D.KEYS && D.KEYS.gb) || ''; CALLS = D.CALL || {};
  // 도서관 소장: 강북·월계·장위 = libs [도서관, 분류번호], 월계어린이 = 예비(sp)
  if (D.OWN) Object.keys(D.OWN).forEach((id) => { const b = BK[id]; if (b) D.OWN[id].forEach((x) => { if (x[0] < 3) b.libs.push(x); else b.sp = (x[1] || '있음') + (x[2] ? ' ?' : ''); }); });
  const c = {};
  D.EB.forEach((k) => { const g = k[1] + '|' + k[3]; c[g] = (c[g] || 0) + 1; EB_RANK[k[0] + '|' + k[1]] = c[g]; });
}
// 시리즈 한 줄 → 색인에 있는 권 제목들 (도서관 장서·국립중앙도서관 바코드 색인의 '권제목')
let VOLS_C = null, VOLS_FOR = null;
function VOLS() {
  if (VOLS_C && VOLS_FOR === ISB) return VOLS_C;
  VOLS_C = {}; VOLS_FOR = ISB;
  Object.keys(ISB).forEach((k) => { const v = ISB[k]; if (Array.isArray(v) && v[1] && !/세트|\bset\b|박스|box/i.test(v[1])) (VOLS_C[v[0]] || (VOLS_C[v[0]] = [])).push(v[1]); });
  return VOLS_C;
}
function normT(t) { return (t || '').toLowerCase().replace(/[\s'’!?,.:;~\-()\[\]"]/g, ''); }
// 같은 제목의 다른 표기: 앞 관사(The·A·An·'(The)'), '&' = 'and', '… 시리즈: 책제목'의 책제목
const ART = /^\s*(?:\(\s*(?:the|an|a)\s*\)|(?:the|an|a)\s+)/i;
function altKeys(t) {
  t = String(t || '');
  const vs = [t, t.replace(/\s*[&＆]\s*/g, ' and ')];
  const m = /^(.*?시리즈)\s*[:：]\s*(.+)$/.exec(t);
  if (m) vs.push(m[2], m[2].replace(/\s*[&＆]\s*/g, ' and '));
  const out = [];
  vs.forEach((x) => [x, x.replace(ART, '')].forEach((y) => { const k = normT(y); if (k.length >= (y === t ? 1 : 4) && !out.includes(k)) out.push(k); }));
  return out;
}
const ECN = { pic: '그림책', rd: '리더스북', prd: '그림책같은리더스북', ch: '챕터북', nv: '소설', nf: '지식책', dc: '사전·만화', best: '베스트' };
const EN_SUBS = ['best', 'pic', 'rd', 'prd', 'ch', 'nv', 'nf', 'dc'];
const BEST_SUBS = ['pic', 'rd', 'prd', 'ch', 'nv', 'nf'];
const LV_MAIN = ['J1', 'J2', 'J3', 'J4', 'J5'];
const LV_MORE = ['J0', 'J6', 'J7', 'J8', 'J9', 'J10'];
const LV_ORDER = ['J0', 'J1', 'J2', 'J3', 'J4', 'J5', 'J6', 'J7', 'J8', 'J9', 'J10'];
const PAGE = 40;
let LIB_DATA = false, ISB = {}, OWN_V = '', GBK = '', CALLS = {};   // CALLS = 집 컴퓨터에서 미리 모아 넣은 청구기호 {책ID: {도서관: [청구기호들, 확실, 자료실]}}   // GBK = 강북 도서관이 준 임시 인증키(암호화된 데이터에서)
   // 도서관 장서 자료가 붙으면 LIB_DATA = true, ISB = 바코드(ISBN) → 책
function toIso(d) { return d; }
function fromIso(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : ''; }
function lvIdx(l) { const i = LV_ORDER.indexOf(l); return i < 0 ? 99 : i; }
const NONE_BASE = { id: 'N1', t: '', a: '', lv: '', rev: 0, star: 0, pg: 0, lang: 'ko', cat: '', libs: [], sp: 0 };
const LEVEL_COLORS = ['#0CA678', '#63D6A8', '#B2F2DB'];
const ICONS = {
  log: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z',
  stats: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  list: 'M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5v14zM20 17v4H6.5',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
};
const ON = 'border: none; background: #0CA678; color: #FFFFFF; font-weight: 700';
const OFF = 'border: 1px solid #E5E8EB; background: #FFFFFF; color: #4E5968';
const SEG_ON = 'background: #FFFFFF; color: #087F5B';
const SEG_OFF = 'background: transparent; color: #8B95A1';
const CHIP_MAIN = 'font-size: 12px; font-weight: 700; color: #087F5B; background: #E6F8F1; border-radius: 6px; padding: 2px 6px';
const CHIP = 'font-size: 11.5px; color: #4E5968; background: #F2F4F6; border-radius: 6px; padding: 2px 6px';
const CHIP_DASH = 'font-size: 12px; color: #8B95A1; border: 1px dashed #C4CAD0; border-radius: 6px; padding: 1px 5px';
const CHIP_WARN = 'font-size: 12px; color: #D9480F; font-weight: 500';
const CHIP_LV = 'font-size: 13px; font-weight: 700; color: #FFFFFF; background: #0CA678; border-radius: 6px; padding: 2px 7px';
const CHIP_LVK = 'font-size: 12px; font-weight: 700; color: #D9480F; background: #FFF3E4; border-radius: 6px; padding: 2px 6px';
const CHIP_HOME = 'font-size: 12px; font-weight: 700; color: #5B21B6; background: #F0EAFD; border-radius: 6px; padding: 2px 6px';
const CHIP_TAG = 'font-size: 12px; color: #4E5968; background: #F2F4F6; border-radius: 6px; padding: 2px 6px';
const CHIP_LOAN = 'font-size: 12px; font-weight: 700; color: #087F5B; background: #E6F8F1; border-radius: 6px; padding: 2px 6px';
const CHIP_DUE = 'font-size: 12px; font-weight: 700; color: #FFFFFF; background: #F04452; border-radius: 6px; padding: 2px 6px';
const BOX_ON = 'width: 26px; height: 26px; border-radius: 13px; background: #0CA678; color: #FFFFFF; font-size: 16px; display: flex; align-items: center; justify-content: center';
const BOX_OFF = 'width: 24px; height: 24px; border-radius: 12px; border: 2px solid #D1D6DB; background: #FFFFFF';
const LIBS4 = ['강북', '월계', '장위', '월계어린이'];
// 시리즈의 한 권이면 소장 정보는 그 시리즈 줄의 것
function libSrc(b) { return (b.libs && b.libs.length) || b.sp || !b.link || !BK[b.link] ? b : BK[b.link]; }
// 청구기호 순서 (서가 순서): 별치기호(모·유·그림책 …) → 분류번호(숫자) → 저자기호
function shelfKey(cn) {
  const s = String(cn || '').replace(/\s*\?$/, '').trim();
  const m = /^([^\d]*?)\s*(\d+(?:\.\d+)?)(.*)$/.exec(s);
  return m ? [m[1].replace(/\s+/g, ''), parseFloat(m[2]), m[3].replace(/^[\s\-]+/, '')] : [s, 1e9, ''];
}
function shelfCmp(a, b) {
  if (!a || !b) return (a ? 0 : 1) - (b ? 0 : 1);
  return a[0].localeCompare(b[0], 'ko') || (a[1] - b[1]) || a[2].localeCompare(b[2], 'ko', { numeric: true });
}
const LIBN4 = ['강북문화정보', '월계', '장위행복누림', '월계어린이'];
function nearLibs(b) { const L = libSrc(b); return (L.libs || []).map((x) => x[0]).concat(L.sp ? [3] : []); }
const BADGE = {
  list: 'font-size: 14px; line-height: 1.45; font-weight: 700; color: #D9480F; background: #FFF3E4; border-radius: 10px; padding: 8px 10px',
  jam: 'font-size: 14px; line-height: 1.45; font-weight: 700; color: #087F5B; background: #E6F8F1; border-radius: 10px; padding: 8px 10px',
  none: 'font-size: 14px; line-height: 1.45; color: #4E5968; background: #F2F4F6; border-radius: 10px; padding: 8px 10px',
};

function fmt(m) {
  if (!m) return '0분';
  const h = Math.floor(m / 60), r = Math.round(m % 60);
  return ((h ? h + '시간 ' : '') + (r ? r + '분' : '')).trim();
}
function pct(v, goal) { return goal > 0 ? Math.round((v / goal) * 100) : 0; }
function now() { return new Date().toTimeString().slice(0, 5); }
function dnum(d) { return Number(String(d || '0').replace(/-/g, '')) || 0; }
function libChips(b, home) {
  // 시리즈의 한 권(잠수네에는 시리즈로만 있음)이면 그 시리즈를 가진 도서관을 보여 줌
  const L = (b.libs && b.libs.length) || b.sp || !b.link || !BK[b.link] ? b : BK[b.link];
  // x = [도서관, 그 도서관 분류번호(여러 판이면 ·로), 1=같은 판인지 불확실]
  // 청구기호를 불러온 적 있으면(책을 열었거나 '청구기호 불러오기') 분류번호 대신 진짜 청구기호
  const cc = typeof CallCache !== 'undefined' ? CallCache.get(L.id) : null;
  // 청구기호가 있는 도서관만 보여 줌 (분류번호만 있는 건 서가에서 찾는 데 쓸모가 없어서 안 보임)
  const out = (L.libs || []).map((x) => [x, callOf(L.id, x[0], cc)]).filter(([, g]) => g && g.cn.length).map(([x, g], i) => (
    { lib: x[0], text: LIBS[x[0]] + ' ' + g.cn[0] + (g.sure ? '' : ' ?'), style: g.sure ? (i === 0 ? CHIP_MAIN : CHIP) : CHIP_DASH }));
  if (home) out.unshift({ text: '우리집 책', style: CHIP_HOME });
  if (b.sr) out.push({ text: '잠수네 ' + b.sr + ' 중 한 권', style: CHIP });
  const spg = L.sp ? callOf(L.id, 3, cc) : null;
  const spOk = !!(spg && spg.cn.length);
  if (LIB_DATA && !out.length && spOk) out.push({ lib: 3, text: '예비 · 월계어린이 ' + spg.cn[0] + (spg.sure ? '' : ' ?'), style: CHIP_DASH });
  if (LIB_DATA && BK[L.id] && !out.length && !spOk && !home) out.push({ text: '근처 도서관 모두 없음 · 상호대차 확인', style: CHIP_WARN });
  if (b.x) out.push({ text: (b.lang === 'en' ? '한글판 ' : '원서 ') + b.x, style: CHIP });
  return out;
}


class Component extends DCLogic {
  constructor(props) {
    super(props);
    const init = props.init || {};
    const now = new Date();
    this.state = Object.assign({
      tab: 'log', sheet: null, res: null,
      dayISO: TODAY, levels: { jip: 'J3', video: 'JD4', read: 'J3' }, lvKey: null,
      entries: [], toast: null,
      goals: { jip: 30, video: 60, audio: 30, read: 20, kor: 60 },
      grades: ['초1'], plans: [1], statTab: 'day', statOff: 0, lvLang: 'en', lvMeasure: 'p',
      lang: 'en', ensub: 'best', ebest: 'pic', elv: [], lvMoreOpen: false,
      kosub: 'bw', kobw: 'w', week: 0, month: now.getMonth() + 1, etcLang: 'all',
      ltab: 'todo', view: 'order', more: PAGE,
      reads: {}, parts: [], pgSrc: null, pgDate: TODAY, pgN: '', pgPrev: null, pgErr: '', volThen: '', extra: [], manual: {}, pgFix: {}, home: {}, isbnMap: {}, calls: {}, callBatch: '', libDiag: '', scanIsbn: '', scanAlt: null, mCands: null, askId: null, scanCount: 0, scanMsg: '',
      dateId: null, dateSnap: null, volId: null, volQ: '', volIsbn: '', volVia: '', volPrev: null, volPg: 0,
      mTitle: '', mPages: '', mLang: 'ko', mLevel: '', mErr: '', mExpand: false, mDate: TODAY, pgCustom: '', pgCustomN: '', lvOpen: false, ed: null,
      loans: {}, loanDays: 14, libPick: 0, lmode: 'list', fq: '', fLang: 'all', fNear: false, fUnread: false, fSel: {}, wLib: 'all', wSel: {}, filtOpen: false,
    }, init);
    // 카메라 화면이 붙고 떨어질 때 (한 번만 만든 함수여야 깜빡이지 않음)
    this.videoRef = (el) => props.api.camera(el, (code, how) => this.onScan(code, { how }), (msg) => this.setState({ scanMsg: msg }));
  }
  async onScan(isbn, opts) {
    if (this.state.sheet !== 'scan' || this.state.res || this.scanBusy) return;
    this.scanBusy = true;
    // alt: 상품 바코드(UPC)를 찍고 ISBN 번호를 쳐서 찾는 중이면, 고른 책을 그 상품 바코드로도 기억
    this.setState({ scanMsg: (isProdCode(isbn) ? '바코드 ' : 'ISBN ') + isbn + ' 찾는 중…', scanIsbn: '', scanAlt: opts && opts.alt ? { code: opts.alt, isbn } : null });
    try {
      const f = await this.props.api.findIsbn(isbn, this.state);
      if (this.state.sheet !== 'scan') return;
      if (f.upc) {
        // ISBN이 아닌 상품 바코드 → 찾기로 (판권면의 ISBN 번호를 치거나 제목으로). 고르면 이 바코드를 기억
        this.setState({ sheet: 'manual', scanIsbn: isbn, mTitle: '', mPages: '', mLang: 'en', mLevel: '', mErr: '', mExpand: false, mDate: TODAY, mCands: null,
          scanMsg: '바코드를 네모 칸에 맞춰 주세요' });
        return;
      }
      if (f.cands) {
        // 바코드 하나에 잠수네 책이 여러 권 → 목록에서 고르기
        this.setState({ sheet: 'manual', scanIsbn: isbn, mCands: { isbn, ids: f.cands, kind: f.kind, vt: f.vt || '', a: f.a || '', pg: f.pg || 0 }, mTitle: '', mPages: '', mLang: 'ko', mLevel: '', mErr: '', mExpand: false, mDate: TODAY,
          scanMsg: '바코드를 네모 칸에 맞춰 주세요' });
        return;
      }
      const ocr = opts && /ocr/.test(opts.how || '');        // 바코드가 아니라 ISBN 숫자 글자를 읽어 찾음
      if (f.id) this.openRes(f.id, 'scan', null, isbn, f.how);
      else if (f.q && this.hasTitle(f.q)) {
        // 바코드 정보로 제목은 알았는데 잠수네 책과 바로 못 이었을 때 → 그 제목으로 찾은 목록에서 고르기
        this.setState({ sheet: 'manual', scanIsbn: isbn, mTitle: f.q, mPages: f.nb && f.nb.pg ? String(f.nb.pg) : '', mLang: (f.nb && f.nb.lang) || 'ko', mLevel: '', mErr: '', mExpand: false, mDate: TODAY,
          scanMsg: '바코드를 네모 칸에 맞춰 주세요' });
        return;
      } else if (f.nb) this.openRes('N1', 'scan', f.nb, isbn, f.how);
      else {
        // 모르는 바코드 → 바로 제목 찾기로. 고른 책은 이 바코드로 기억 (가족 폰도 같이)
        this.setState({ sheet: 'manual', scanIsbn: isbn, mTitle: '', mPages: '', mLang: 'ko', mLevel: '', mErr: '', mExpand: false, mDate: TODAY,
          scanMsg: '바코드를 네모 칸에 맞춰 주세요' });
        return;
      }
      if (ocr && this.state.res) this.setState({ res: Object.assign({}, this.state.res, { ocr: opts.how }) });
      this.setState({ scanMsg: '바코드를 네모 칸에 맞춰 주세요' });
    } catch (e) {
      this.setState({ scanMsg: '책 정보를 못 받았어요 · 인터넷을 확인해 주세요' });
    } finally { this.scanBusy = false; }
  }
  book(id, s) { s = s || this.state; return BK[id] || s.manual[id] || null; }
  // 목록에 보일 청구기호: 불러온 적 있으면 진짜 청구기호, 없으면 분류번호
  cnText(b) {
    // 청구기호를 아는 도서관을 먼저 (없으면 첫 도서관의 분류번호)
    const hit = b.libs.map((x) => [x, callOf(b.id, x[0])]).find(([, g]) => g && g.cn.length);
    if (hit) return LIBS[hit[0][0]] + ' ' + hit[1].cn[0] + (hit[1].sure ? '' : ' ?');
    return '';                                   // 청구기호를 모르면 안 보임 (분류번호는 쓸모없음)
  }
  hasTitle(q) { const k = normT(q); return k.length >= 2 && ALL.concat(Object.values(this.state.manual)).some((b) => (b.n || (b.n = normT(b.t))).includes(k)); }
  isHome(id) { return !!this.state.home[id]; }
  // 레벨 × 월 집계 (읽은 기록 전체). 레벨은 책의 잠수네 레벨, 모르면 '모름'
  levelStats(lang, s) {
    s = s || this.state;
    const cell = () => ({ n: 0, p: 0, ids: new Set() });
    const grid = {}, rowT = {}, colT = {}, all = cell(), lvSet = new Set();
    // 쪽수는 읽은 날마다 (나눠 읽은 날엔 그날 쪽수, 다 읽은 날엔 남은 쪽수) · 횟수·권수는 다 읽은 날에
    this.pageInfo(s).ev.forEach((e) => {
      const b = this.book(e.id, s); if (!b || b.lang !== lang) return;
      const m = /^(JK|J)(\d+)/.exec(String(b.lv || '').toUpperCase());
      const lv = m && (m[1] === 'JK') === (lang === 'ko') ? m[1] + (+m[2]) : '모름';
      lvSet.add(lv);
      const mo = e.d.slice(0, 7);
      const g = (grid[mo] || (grid[mo] = {}));
      [g[lv] || (g[lv] = cell()), rowT[mo] || (rowT[mo] = cell()), colT[lv] || (colT[lv] = cell()), all].forEach((c) => {
        c.p += e.pg;
        if (e.done) { c.n += 1; c.ids.add(e.id); }
      });
    });
    const levels = Array.from(lvSet).sort((a, b) => (a === '모름') - (b === '모름') || (parseInt(a.replace(/\D/g, ''), 10) || 0) - (parseInt(b.replace(/\D/g, ''), 10) || 0));
    return { levels, months: Object.keys(grid).sort(), grid, rowT, colT, all };
  }
  pages(b, s) { s = s || this.state; return s.pgFix[b.id] || b.pg || 0; }
  // ---- 나눠 읽기: 날마다 읽은 쪽수(parts)와 다 읽음(reads)을 책마다 날짜 순으로 엮음
  //  ev = 통계에 들어갈 쪽수 (나눠 읽은 날엔 그날 쪽수 · 다 읽은 날엔 책 쪽수 − 그동안 나눠 읽은 쪽수)
  //  cur = 지금 읽는 중인 책 { sum: 지금까지 쪽수, from: 시작한 날, last: 마지막으로 읽은 날, lastPg, total }
  pageInfo(s) {
    s = s || this.state;
    const c = this._pi;
    if (c && c.r === s.reads && c.p === s.parts && c.m === s.manual && c.f === s.pgFix && c.e === s.entries) return c.v;
    const ev = [], cur = {}, P = {};
    (s.parts || []).forEach((p) => { (P[p.b] || (P[p.b] = [])).push(p); });
    const CE = {};
    s.entries.forEach((e) => { if (e.src) { const m = CE[e.src] || (CE[e.src] = {}); (m[e.date] || (m[e.date] = [])).push(e); } });
    new Set(Object.keys(s.reads).concat(Object.keys(P))).forEach((id) => {
      const b = this.book(id, s); if (!b) return;
      const total = this.pages(b, s) || 0;
      // 다 읽은 날의 시각·만든 때는 그 기록 줄(entries)에서 (모르면 그날 맨 끝)
      const ce = CE[id] || {};
      const items = (P[id] || []).map((p) => ({ k: p.stop ? 's' : 'p', o: 0, d: p.d, t: p.t || '', m: p.mk || 0, p }))
        .concat((s.reads[id] || []).map((d) => { const e = (ce[d] || []).shift(); return { k: 'c', o: 1, d, t: e && e.time ? e.time : '~', m: e && e.mk ? e.mk : 0 }; }));
      // 날짜 → 시각 → 만든 때 순 · 같으면 나눠 읽은 쪽수 다음에 다 읽음
      items.sort((x, y) => cmp(x.d, y.d) || cmp(x.t, y.t) || (x.m && y.m ? x.m - y.m : 0) || x.o - y.o);
      let sum = 0, from = '', last = null;
      items.forEach((it) => {
        if (it.k === 'p') { if (!from) from = it.d; sum += it.p.pg; last = it.p; ev.push({ id, d: it.d, pg: it.p.pg, done: false, at: sum, part: it.p }); }
        else if (it.k === 's') { sum = 0; from = ''; last = null; }
        else { ev.push({ id, d: it.d, pg: Math.max(0, total - sum), done: true, split: sum > 0 }); sum = 0; from = ''; last = null; }
      });
      // 책 끝까지 쪽수가 다 찼는데 다 읽음 줄이 없는 경우(옛 기록 순서 꼬임 등)는 '읽는 중'으로 보지 않음
      if (last && !(total && sum >= total)) cur[id] = { sum, from, last: last.d, lastPg: last.pg, total };
    });
    const v = { ev, cur };
    this._pi = { r: s.reads, p: s.parts, m: s.manual, f: s.pgFix, e: s.entries, v };
    return v;
  }
  // 날짜 고르기 칩: 오늘 · 어제 · 그저께 · 다른 날(달력) — 쪽수 넣기 창과 직접 입력 창에서 같이 씀
  dateChips(cur, set) {
    const md = (iso) => (+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10));
    const days = [0, 1, 2].map((k) => {
      const iso = addDays(TODAY, -k), on = cur === iso;
      return { label: k === 0 ? '오늘 ' + md(iso) : k === 1 ? '어제' : '그저께', style: on ? ON : OFF, on, pick: () => set(iso) };
    });
    const other = !days.some((d) => d.on);
    return {
      days, label: md(cur),
      calStyle: other ? 'border: 1.5px solid #0CA678; background: #E6F8F1; color: #087F5B; font-weight: 700' : 'border: 1px solid #E5E8EB; background: #FFFFFF; color: #4E5968',
      calLabel: other ? md(cur) : '다른 날',
      calOpen: (e) => { try { if (e.target.showPicker) e.target.showPicker(); } catch (x) { /* 폰은 눌러도 바로 달력 */ } },
      iso: cur, max: TODAY,
      change: (e) => { const d = fromIso(e.target.value); if (d && dnum(d) <= dnum(TODAY)) set(d); },
    };
  }
  progText(cu) { return cu.total ? cu.sum + ' / ' + cu.total + '쪽' : '지금까지 ' + cu.sum + '쪽'; }
  snap(s) { return { reads: s.reads, parts: s.parts, entries: s.entries, extra: s.extra, manual: s.manual, pgFix: s.pgFix, home: s.home, isbnMap: s.isbnMap, scanCount: s.scanCount, loans: s.loans, fSel: s.fSel, wSel: s.wSel }; }
  readPatch(s, b, pg, d) {
    const D = d || TODAY;                                   // 다 읽은 날 (직접 입력에서 날짜를 고르면 그날)
    const reads = Object.assign({}, s.reads);
    const arr = (reads[b.id] || []).concat([D]).sort();
    reads[b.id] = arr;
    const key = b.lang === 'en' ? 'read' : 'kor';
    const e = { id: 'p' + uid(), key, min: 0, pages: pg || 0, level: b.lang === 'en' ? (b.lv || '') : '', time: now(), mk: Date.now(), book: b.t, src: b.id, nth: arr.length, date: D };
    const cu = this.pageInfo(s).cur[b.id];       // 읽는 중이던 책 → 통계엔 남은 쪽수만 더해짐
    const text = cu ? '‘' + b.t + '’ 다 읽음 · ' + (key === 'read' ? '영책 ' : '한책 ') + Math.max(0, (pg || 0) - cu.sum) + '쪽 더 (모두 ' + (pg || cu.sum) + '쪽)'
      : '‘' + b.t + '’ ' + (arr.length > 1 ? '또 읽음 (' + arr.length + '번째)' : '읽음') + ' · ' +
      (pg ? (key === 'read' ? '영책 ' : '한책 ') + pg + '쪽 기록' : '쪽수 없이 기록');
    return { patch: { reads, entries: s.entries.concat([e]) }, text: (D !== TODAY ? fmtD(D) + ' · ' : '') + text };
  }
  markRead(id, opts) {
    opts = opts || {};
    const s = this.state, b = this.book(id);
    // 잠수네 '○○ 시리즈' 한 줄 → 읽은 권을 고르게 (시리즈 전체를 읽음으로 치지 않음)
    if (!opts.whole && isSeries(b) && !b.manual) { this.openVol(id, { via: 'list' }); return; }
    const pg = opts.pg != null ? opts.pg : this.pages(b);
    if (!pg && !opts.skipAsk) { this.setState({ sheet: 'ask', askId: id, pgCustom: '', pgCustomN: '', pgErr: '' }); return; }
    const r = this.readPatch(s, b, pg);
    const pgFix = opts.pg ? Object.assign({}, s.pgFix, { [id]: opts.pg }) : s.pgFix;
    this.setState(Object.assign(r.patch, { pgFix, sheet: null, askId: null, toast: { text: r.text, snap: this.snap(s) } }));
  }
  unread(id) {
    const s = this.state, b = this.book(id);
    const arr = (s.reads[id] || []).slice();
    if (!arr.length) return;
    const last = arr.pop();
    const reads = Object.assign({}, s.reads);
    if (arr.length) reads[id] = arr; else delete reads[id];
    const entries = this.dropEntry(s.entries, id, last);
    const text = arr.length ? '‘' + b.t + '’ 마지막 읽음 취소 (' + (arr.length + 1) + '번 → ' + arr.length + '번)' : '‘' + b.t + '’ 다시 읽을 책으로';
    this.setState({ reads, entries, toast: { text, snap: this.snap(s) } });
  }
  dropEntry(entries, id, date) {
    const mine = entries.filter((e) => e.src === id && (e.date || TODAY) === date);
    if (!mine.length) return entries;
    const le = mine[mine.length - 1];
    return entries.filter((e) => e !== le);
  }
  addExtra(b, src, read, o) {
    const s = this.state;
    let manual = s.manual, id = b.id;
    if (b.newManual) {
      id = 'M' + uid();
      manual = Object.assign({}, manual, { [id]: Object.assign({}, b, { id, manual: true, newManual: undefined }) });
    }
    const extra = s.extra.some((x) => x.id === id) ? s.extra : [{ id, src, added: TODAY }].concat(s.extra);
    const s2 = Object.assign({}, s, { manual, extra });
    const nb = this.book(id, s2);
    const isbnMap = s.scanIsbn ? this.rememberIsbn(s, s.scanIsbn, id) : null;
    let patch = { manual, extra, isbnMap: isbnMap || s.isbnMap, scanIsbn: '' }, text = '‘' + nb.t + '’ 기타에 담았어요' + (isbnMap ? ' · 이 바코드를 기억했어요' : '');
    if (read) {
      const r = this.readPatch(s2, nb, this.pages(nb, s2), o && o.date);
      patch = Object.assign(patch, r.patch); text = r.text + ' · 기타에 넣었어요';
    }
    this.setState(Object.assign(patch, { sheet: null, res: null, tab: 'list', lang: 'etc', etcLang: 'all', ltab: read ? 'done' : 'todo', view: 'order', more: PAGE, toast: { text, snap: this.snap(s) } }));
  }
  where(id) {
    const out = [];
    DATA.KW.forEach((k) => { if (k[0] === id) out.push('한글 위클리 ' + GRADES[k[1] - 1] + ' 플랜' + k[2] + ' · ' + k[3] + '월 ' + k[4] + '주차'); });
    DATA.KB.forEach((k) => { if (k[0] === id) out.push('한글 베스트 ' + GRADES[k[1] - 1] + ' · ' + k[3] + '단계'); });
    DATA.KG.forEach((k) => { if (k[0] === id) out.push('한글 고전 ' + GRADES[k[1] - 1] + ' · ' + k[3] + '단계'); });
    const b = BK[id];
    if (b && b.lang === 'en' && b.ec) out.push('영어 ' + ECN[b.ec] + ' ' + b.lv);
    DATA.EB.forEach((k) => { if (k[0] === id) out.push('영어 ' + ECN[k[1]] + ' 베스트 ' + k[3] + '단계'); });
    return out;
  }
  placeOf(id) {
    const out = [], b = this.book(id);
    if (b && b.lang === 'en' && b.ec) out.push(ECN[b.ec] + (b.sr ? ' · ' + b.sr : ''));
    DATA.EB.forEach((k) => { if (k[0] === id) out.push(ECN[k[1]] + ' 베스트'); });
    DATA.KW.forEach((k) => { if (k[0] === id) out.push('위클리 ' + GRADES[k[1] - 1] + ' 플랜' + k[2] + ' ' + k[3] + '월 ' + k[4] + '주차'); });
    DATA.KB.forEach((k) => { if (k[0] === id) out.push('베스트 ' + GRADES[k[1] - 1]); });
    DATA.KG.forEach((k) => { if (k[0] === id) out.push('고전 ' + GRADES[k[1] - 1]); });
    if (this.state.extra.some((x) => x.id === id)) out.push('기타');
    if (b && b.link && b.link !== id && BK[b.link]) this.placeOf(b.link).forEach((x) => { if (!out.some((y) => y.startsWith(x))) out.push(x); });   // 시리즈의 한 권
    if (!out.length && b && BK[id] && b.lang === 'ko') out.push('한글 전체목록' + (b.cat ? ' · ' + b.cat : ''));
    return Array.from(new Set(out));
  }
  findExtraId(title, id) {
    const ex = this.state.extra.find((x) => x.id === id || (this.book(x.id) || {}).t === title);
    return ex ? ex.id : null;
  }
  goList(id, read) {
    const patch = { sheet: null, res: null, tab: 'list', view: 'order', ltab: read ? 'done' : 'todo', more: PAGE, week: 0 };
    const k = DATA.KW.find((x) => x[0] === id), kb = DATA.KB.find((x) => x[0] === id), kg = DATA.KG.find((x) => x[0] === id);
    const eb = DATA.EB.find((x) => x[0] === id), b = BK[id];
    if (k) Object.assign(patch, { lang: 'ko', kosub: 'bw', kobw: 'w', month: k[3], week: k[4] });
    else if (kb) Object.assign(patch, { lang: 'ko', kosub: 'bw', kobw: 'b' });
    else if (kg) Object.assign(patch, { lang: 'ko', kosub: 'gj' });
    else if (b && b.lang === 'en' && b.ec) Object.assign(patch, { lang: 'en', ensub: b.ec, elv: [b.lv] });
    else if (eb) Object.assign(patch, { lang: 'en', ensub: 'best', ebest: eb[1], elv: [eb[3]] });
    else Object.assign(patch, { lang: 'etc', etcLang: 'all' });
    this.setState(patch);
  }
  // ---- 바코드 / 찾기 팝업: 기록 버튼 하나
  // 시리즈의 한 권 레벨 (12/12): 잠수네 목록(PDF)엔 시리즈 한 줄에 레벨 하나뿐 → 권마다 레벨이 다른 잠수네 앱과 어긋날 수 있음
  //  (우리 집 잠수네 기록에서 시리즈 권 234권 중 26권이 시리즈 레벨과 달랐음 · Arthur and the Baby: 시리즈 J4, 잠수네 앱 J3)
  //  → 시리즈 레벨을 그대로 쓴 권이면 알려 주고 [레벨 고치기]로 그 권만 고침 (기타책 레벨 칸에 남아 통계에도)
  volLevel(b) {
    const ser = b && b.link ? BK[b.link] : null;
    if (!ser || !isSeries(ser) || b.src === 'import') return null;  // 잠수네 읽은책 목록에서 온 권은 잠수네가 매긴 그 권 레벨
    const seen = new Set();
    Object.values(this.state.manual).forEach((x) => { if (x.link === ser.id && x.src === 'import' && x.lv) seen.add(x.lv); });
    const lvs = Array.from(seen).sort((x, y) => (parseInt(x.replace(/\D/g, ''), 10) || 0) - (parseInt(y.replace(/\D/g, ''), 10) || 0));
    return { ser, fixed: !!b.lv && b.lv !== ser.lv, mix: lvs.length > 1 || (lvs.length === 1 && lvs[0] !== ser.lv) ? lvs : null };
  }
  setResLevel(lv) {
    const s = this.state, r = s.res;
    if (!r) return;
    if (r.origId === 'N1') {
      // 아직 안 담긴 권 → 고친 레벨로 지금 담아 둠 (다음에 찍어도 이 레벨 · 바코드도 기억)
      const snap = Object.assign(this.snap(s), { res: r });       // 되돌리면 담기 전 그대로
      this.setState({ res: Object.assign({}, r, { nb: Object.assign({}, r.nb || {}, { lv }) }) });
      const R = this.resolveRes(this.state);
      this.setState({ manual: R.manual, extra: R.extra, isbnMap: R.isbnMap || this.state.isbnMap, lvOpen: false,
        res: Object.assign({}, this.state.res, { origId: R.id, nb: null }), toast: { text: '이 권 레벨을 ' + lv + '로 고쳤어요', snap } });
      return;
    }
    const b = s.manual[r.origId];
    if (!b) return;
    this.setState({ manual: Object.assign({}, s.manual, { [b.id]: Object.assign({}, b, { lv }) }), lvOpen: false, toast: { text: '이 권 레벨을 ' + lv + '로 고쳤어요', snap: this.snap(s) } });
  }
  closeDates() {
    const st = this.state;
    const changed = st.dateSnap && JSON.stringify(st.dateSnap.reads) !== JSON.stringify(st.reads);
    this.setState({ sheet: null, dateId: null, dateSnap: null, toast: changed ? { text: '읽은 날짜를 고쳤어요', snap: st.dateSnap } : null });
  }
  closeScan() {
    const st = this.state;
    this.setState({ sheet: null, res: null, toast: st.scanCount ? { info: true, text: '바코드로 ' + st.scanCount + '권 기록했어요 · 기록 탭에 쪽수가 들어갔어요' } : null });
  }
  // 책 정보 창 닫기: 바코드로 연 창이면 카메라로 돌아가 다시 찍기
  closeRes() { this.setState(this.state.sheet === 'scan' ? { res: null, lvOpen: false } : { sheet: null, res: null, lvOpen: false }); }
  // 폰의 뒤로가기 (12/12): 맨 위에 열린 창 하나만 닫음 → 쪽수 넣기 → 권 고르기 → 책 정보 → 바코드 찍기 순. 닫은 게 있으면 true
  backClose() {
    const s = this.state;
    if (!s.sheet) return false;
    if (s.sheet === 'pg') { if (s.pgSrc) this.closePages(); else this.setState({ sheet: null }); return true; }
    if (s.sheet === 'vol') { this.setState({ sheet: s.volPrev || null, volId: null, volQ: '' }); return true; }
    if (s.res && (s.sheet === 'scan' || s.sheet === 'result')) { this.closeRes(); return true; }
    if (s.sheet === 'scan') { this.closeScan(); return true; }
    if (s.sheet === 'dates') { this.closeDates(); return true; }
    if (s.sheet === 'edit') { this.closeEdit(); return true; }
    this.setState({ sheet: null, askId: null, scanIsbn: '' });
    return true;
  }
  resBook() {
    const r = this.state.res;
    if (r.origId === 'N1') return Object.assign({}, NONE_BASE, r.nb || {}, { lang: r.lang || (r.nb && r.nb.lang) || 'ko' });
    return this.book(r.origId);
  }
  openRes(origId, via, nb, isbn, how) {
    if (origId === 'N1') origId = this.findExtraId(nb.t, null) || 'N1';
    this.setState({ res: { origId, via, status: 'view', lang: (nb && nb.lang) || 'ko', nb: nb || null, isbn: isbn || '', how: how || '', mine: how === 'mine' }, sheet: via === 'scan' ? 'scan' : 'result', toast: null, pgCustom: '', pgCustomN: '', lvOpen: false });
    if (BK[origId]) this.loadCalls(origId);
  }
  // 도서관 청구기호·대출 상태 (우리 시트가 도서관에 대신 물어봄)
  libsOf(b) { return (b.libs || []).map((x) => x[0]).concat(b.sp ? [3] : []); }
  async loadCalls(id, force) {
    const b = BK[id];
    if (!b || !this.props.api.libPost) return;
    const libs = this.libsOf(b);
    if (!libs.length) return;
    const c = CallCache.get(id);
    const put = (v) => this.setState({ calls: Object.assign({}, this.state.calls, { [id]: v }) });
    if (c && !force && Date.now() - c.at < CALL_TTL) { put(c); return; }
    put(Object.assign({}, c || { r: {} }, { busy: true }));
    let r;
    try { r = await lookupCalls(b, libs, this.state.isbnMap, this.props.api.libPost); } catch (e) { r = { at: Date.now(), r: {}, err: 'net' }; }
    if (!r.err || r.err === 'gbkey' || r.err === 'gbquota') CallCache.put(id, Object.assign({}, r, { at: r.err ? Date.now() - CALL_TTL + (r.err === 'gbquota' ? 3600000 : 600000) : r.at }));   // 키 오류 10분, 한도 초과 1시간 뒤 다시
    put(r.err && c ? Object.assign({}, c, { err: r.err }) : r);
  }
  // 목록에 보이는 강북 책은 저절로 청구기호를 받아 둠 (버튼 없이, 폰에 30일 보관)
  wantCall(id) {
    const b = BK[id];
    if (!b || !b.libs.some((x) => x[0] === 0) || !this.props.api.libPost || this._cStop) return;
    if (CALLS[id] && CALLS[id][0]) return;                       // 미리 모아 넣은 청구기호가 있으면 안 물어봄
    if (!AUTO_CALLS) return;                                      // 강북 API 하루 한도(약 1,000번)는 집 컴퓨터 수집에 쓰려고 목록 자동 받기는 꺼 둠
    const seen = this._cSeen || (this._cSeen = new Set());
    if (seen.has(id)) return;
    const c = CallCache.get(id);
    if (c && Date.now() - c.at < CALL_KEEP) return;
    seen.add(id);
    (this._cq || (this._cq = [])).push(id);
    if (!this._cRun) { this._cRun = true; setTimeout(() => this.runCalls(), 400); }
  }
  async runCalls() {
    try {
      while (this._cq && this._cq.length) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) break;
        const batch = this._cq.splice(0, 15);
        let r;
        try { r = await lookupMany(batch.map((id) => BK[id]), this.state.isbnMap, this.props.api.libPost); } catch (e) { batch.forEach((id) => this._cSeen.delete(id)); break; }
        if (r.err) { this._cStop = true; break; }            // 시트 코드 예전 판·인증키 문제면 그만 (팝업에서 안내)
        r.out.forEach(([id, v]) => CallCache.put(id, v));
        this.setState({ callTick: (this.state.callTick || 0) + 1, callBatch: this._cq.length ? '강북 청구기호 받는 중 · 남은 ' + this._cq.length + '권' : '' });
      }
    } finally {
      this._cRun = false;
      if (this.state.callBatch) this.setState({ callBatch: '' });
    }
  }
  async loadCallsBatch(ids) {
    const todo = ids.filter((id) => { const c = CallCache.get(id); return !c || Date.now() - c.at > CALL_KEEP; }).slice(0, 30);
    if (!todo.length) return;
    this.setState({ callBatch: '청구기호 불러오는 중… (' + todo.length + '권)' });
    let n = 0;
    for (let i = 0; i < todo.length; i += 6) {
      await Promise.all(todo.slice(i, i + 6).map(async (id) => {
        const b = BK[id];
        try {
          const r = await lookupCalls(b, this.libsOf(b), this.state.isbnMap, this.props.api.libPost);
          if (!r.err) { CallCache.put(id, r); if (Object.keys(r.r).length) n += 1; }
        } catch (e) { /* 다음 책 */ }
      }));
      this.setState({ callBatch: '청구기호 불러오는 중… ' + Math.min(i + 6, todo.length) + '/' + todo.length });
    }
    this.setState({ callBatch: '', toast: { info: true, text: '청구기호 ' + n + '권 찾았어요' } });
  }
  // 우리 집 책의 바코드 기억 (도서관 색인에 없는 판본: 예) 국내 수입판 영어책)
  rememberIsbn(s, isbn, id) {
    if (!isbn) return null;
    const m = Object.assign({}, s.isbnMap);
    let ch = false;
    if (!(ISB[isbn] === id && !ISM[isbn]) && m[isbn] !== id) { m[isbn] = id; ch = true; }   // 여러 판 바코드는 색인과 같아도 기억
    // 상품 바코드(UPC)를 찍고 ISBN을 쳐서 찾은 책 → 그 상품 바코드도 같은 책으로 기억
    const alt = s.scanAlt;
    if (alt && alt.isbn === isbn && alt.code !== isbn && m[alt.code] !== id) { m[alt.code] = id; ch = true; }
    return ch ? m : null;
  }
  // 찍은(찾은) 책을 기록할 책으로: 기타에 있던 같은 책 → 그 책 · 처음 보는 책 → 새 책(M…)으로 만들고 기타에 · 바코드 기억
  resolveRes(s) {
    const r = s.res, isNew = r.origId === 'N1', base = this.resBook();
    let manual = s.manual, extra = s.extra, id, tail = '';
    const lists = isNew || base.manual ? [] : this.where(base.id);
    const exId = this.findExtraId(base.t, isNew ? null : base.id);
    if (exId) id = exId;
    else if (isNew) { id = 'M' + uid(); manual = Object.assign({}, manual, { [id]: Object.assign({}, base, { id, manual: true, src: 'scan' }) }); }
    else id = base.id;
    if (!lists.length && !exId && !base.link) { extra = [{ id, src: r.via === 'search' ? 'search' : 'scan', added: TODAY }].concat(extra); tail = ' · 기타에 넣었어요'; }
    else if (base.link && BK[base.link] && isNew) tail = ' · ' + BK[base.link].t + '의 한 권';
    const isbnMap = this.rememberIsbn(s, r.isbn, id);
    if (isbnMap && !ISB[r.isbn]) tail += ' · 이 바코드를 기억했어요';
    return { id, manual, extra, isbnMap, tail };
  }
  recordRes(o) {
    o = o || {};
    const s = this.state, r = s.res;
    const isNew = r.origId === 'N1';
    const base = this.resBook();
    if (!o.whole && !isNew && isSeries(base) && !base.manual) {
      const info = r.isbn ? isbnCache()[r.isbn] : null;            // 바코드로 알아낸 제목이 있으면 미리 넣어 줌
      const sv = info ? seriesVol(info) : null;
      // 바코드 책 정보의 제목을 권 제목으로 미리 (시리즈 이름으로 못 맞췄어도 지은이가 같으면 그 제목)
      const q = sv && sv.ser.id === base.id ? sv.vt : info && authorRel(info.a, base.a) === 'match' && !HANGUL.test(info.t) === (base.lang === 'en') ? tidyVol(cleanTitle(info.t)) : '';
      this.openVol(base.id, { via: r.via, isbn: r.isbn, q, pg: info ? info.pg : 0 });
      return;
    }
    if ((!isNew || base.link) && !this.pages(base) && o.pg == null) { this.setState({ res: Object.assign({}, r, { status: 'askPages' }) }); return; }
    const R = this.resolveRes(s), id = R.id, manual = R.manual, extra = R.extra, isbnMap = R.isbnMap;
    let tail = R.tail;
    const s2 = Object.assign({}, s, { manual, extra });
    const b = this.book(id, s2);
    // 읽는 중이던 책이면 남은 쪽수만 (통계는 pageInfo가 셈 · 시트 줄의 쪽수는 책 쪽수 그대로)
    const pg = o.pg != null ? o.pg : this.pages(b, s2);
    const rp = this.readPatch(s2, b, pg);
    rp.patch.entries[rp.patch.entries.length - 1].via = r.via;
    const pgFix = o.pg ? Object.assign({}, s.pgFix, { [id]: o.pg }) : s.pgFix;
    this.setState(Object.assign({ manual, extra, pgFix, isbnMap: isbnMap || s.isbnMap, scanIsbn: '' }, rp.patch, {
      scanCount: s.scanCount + (r.via === 'scan' ? 1 : 0), res: null, sheet: r.via === 'scan' ? 'scan' : null,
      toast: { text: rp.text + tail, snap: this.snap(s) },
    }));
  }
  // ---- 읽은 날짜 고치기
  changeDate(id, i, iso) {
    const nd = fromIso(iso);
    if (!nd || dnum(nd) > dnum(TODAY)) return;
    const s = this.state;
    const arr = (s.reads[id] || []).slice();
    const old = arr[i];
    if (!old || old === nd) return;
    arr[i] = nd;
    arr.sort((x, y) => dnum(x) - dnum(y));
    let done = false;
    const entries = s.entries.map((e) => {
      if (!done && e.src === id && (e.date || TODAY) === old) { done = true; return Object.assign({}, e, { date: nd }); }
      return e;
    });
    this.setState({ reads: Object.assign({}, s.reads, { [id]: arr }), entries });
  }
  delRead(id, i) {
    const s = this.state;
    const arr = (s.reads[id] || []).slice();
    const old = arr.splice(i, 1)[0];
    const reads = Object.assign({}, s.reads);
    if (arr.length) reads[id] = arr; else delete reads[id];
    const entries = this.dropEntry(s.entries, id, old);
    if (!arr.length) {
      const b = this.book(id);
      this.setState({ reads, entries, sheet: null, dateId: null, toast: { text: '‘' + b.t + '’ 읽은 기록을 다 지워서 읽을 책으로 돌아갔어요', snap: s.dateSnap || this.snap(s) } });
      return;
    }
    this.setState({ reads, entries });
  }
  scopeItems() {
    const s = this.state;
    const gi = s.grades.map((g) => GRADES.indexOf(g) + 1);
    const map = new Map();
    const put = (id, o, tag) => {
      if (!map.has(id)) map.set(id, Object.assign({ id, tags: [] }, o));
      if (tag) map.get(id).tags.push(tag);
    };
    const lvOk = (lv) => !s.elv.length || s.elv.includes(lv);
    if (s.lang === 'ko' && s.kosub === 'bw' && s.kobw === 'w') {
      DATA.KW.forEach((k) => { if (k[3] === s.month && gi.includes(k[1]) && s.plans.includes(k[2])) put(k[0], { w: k[4] }, GRADES[k[1] - 1] + ' 플랜' + k[2]); });
    } else if (s.lang === 'ko') {
      const src = s.kosub === 'gj' ? DATA.KG : DATA.KB;
      src.forEach((k) => { if (gi.includes(k[1])) put(k[0], { g: k[1], ord: k[2], rank: k[2], lv: k[3] }, GRADES[k[1] - 1] + ' ' + k[2] + '번'); });
    } else if (s.lang === 'en' && s.ensub === 'best') {
      DATA.EB.forEach((k) => { if (k[1] === s.ebest && lvOk(k[3])) put(k[0], { ord: k[2], rank: EB_RANK[k[0] + '|' + k[1]], lv: k[3] }); });
    } else if (s.lang === 'en') {
      ALL.forEach((b) => { if (b.lang === 'en' && b.ec === s.ensub && lvOk(b.lv)) put(b.id, { lv: b.lv, ord: -b.rev }); });
    } else {
      s.extra.forEach((x) => { if (s.etcLang === 'all' || this.book(x.id).lang === s.etcLang) put(x.id, { added: x.added, src: x.src }); });
    }
    return Array.from(map.values());
  }
  openVol(id, o) {
    o = o || {};
    this.setState({ sheet: 'vol', volId: id, volQ: o.q || '', volIsbn: o.isbn || '', volVia: o.via || 'list', volPrev: this.state.sheet, volPg: o.pg || 0, volThen: o.then || '', toast: null });
  }
  // 이 시리즈의 아는 권 제목: 우리 집이 기록한 권 + 도서관 장서·국립중앙도서관 색인의 권 제목
  volTitles(id) {
    const s = this.state, seen = {}, out = [];
    const add = (t, m) => {
      const k = normT(t); if (!k) return;
      if (seen[k]) { if (m && !seen[k].m) Object.assign(seen[k], { t, m }); return; }
      seen[k] = { t, m }; out.push(seen[k]);
    };
    Object.values(s.manual).forEach((b) => { if (!b.ghost && b.link === id) add(b.t, b); });
    (VOLS()[id] || []).forEach((t) => add(t, null));
    out.forEach((x) => { const rs = x.m ? s.reads[x.m.id] || [] : []; x.n = rs.length; x.last = rs[rs.length - 1] || ''; });
    return out.sort((a, b) => (b.n > 0) - (a.n > 0) || a.t.localeCompare(b.t, 'en', { numeric: true }));
  }
  // 고른(또는 쓴) 권으로 기록: 그 권이 처음이면 시리즈와 이어진 책으로 만들어 둠
  // 고른 권 제목 → 그 권 책 (처음이면 시리즈와 이어진 새 책 M…) · 바코드 기억
  resolveVol(s, title, o) {
    const ser = this.book(o.serId, s);
    let t = String(title || '').replace(/\s+/g, ' ').trim();
    if (!ser || !t) return null;
    // 색인에 있는 권 제목과 같은 권이면 그 표기로 ('The Talking T. Rex' → '20. The Talking T. Rex')
    const known = (VOLS()[ser.id] || []).find((x) => sameVol(x, t));
    if (known) t = known;
    let manual = s.manual, id;
    const old = Object.values(manual).find((b) => !b.ghost && b.link === ser.id && sameVol(b.t, t));
    if (old) id = old.id;
    else {
      id = 'M' + uid();
      manual = Object.assign({}, manual, { [id]: Object.assign({}, NONE_BASE, { id, t, a: ser.a, lv: ser.lv, pg: o.pg || ser.pg || 0, lang: ser.lang, link: ser.id, sr: ser.t, ec: ser.ec, manual: true, src: o.via === 'scan' ? 'scan' : 'manual' }) });
    }
    const isbnMap = o.isbn ? this.rememberIsbn(s, o.isbn, id) : null;
    return { id, manual, isbnMap, ser, tail: ' · ' + ser.t + '의 한 권' + (isbnMap ? ' · 이 바코드를 기억했어요' : '') };
  }
  recordVol(title) {
    const s = this.state;
    const o = { serId: s.volId, pg: s.volPg, via: s.volVia, isbn: s.volIsbn };
    if (s.volThen === 'pages') {
      // [읽은 쪽수 기록]으로 왔으면 그 권의 쪽수 넣기로 (책은 저장할 때 만듦)
      const V = this.resolveVol(s, title, o); if (!V) return;
      const t = (this.book(V.id, Object.assign({}, s, { manual: V.manual })) || {}).t || title;
      this.openPages({ vol: Object.assign({ t }, o), prev: s.volVia === 'scan' ? 'scan' : null });
      return;
    }
    const V = this.resolveVol(s, title, o); if (!V) return;
    const id = V.id, manual = V.manual, isbnMap = V.isbnMap;
    const s2 = Object.assign({}, s, { manual }), b = this.book(id, s2);
    const rp = this.readPatch(s2, b, this.pages(b, s2));
    rp.patch.entries[rp.patch.entries.length - 1].via = s.volVia || 'list';
    const scan = s.volVia === 'scan';
    this.setState(Object.assign({ manual, isbnMap: isbnMap || s.isbnMap, scanIsbn: '' }, rp.patch, {
      sheet: scan ? 'scan' : null, res: null, volId: null, volQ: '', volIsbn: '', volThen: '',
      scanCount: s.scanCount + (scan ? 1 : 0),
      toast: { text: rp.text + V.tail, snap: this.snap(s) },
    }));
  }
  // ---- 날마다 읽은 쪽수 넣기 ([읽은 쪽수 기록] · 기록 탭의 읽는 중인 책)
  //  o.res = 찍은(찾은) 책 · o.vol = 시리즈에서 고른 권 · o.id = 이미 있는 책
  openPages(o) {
    o = o || {};
    const s = this.state;
    if (o.res) {
      const r = s.res, isNew = r.origId === 'N1', base = this.resBook();
      if (!o.whole && !isNew && isSeries(base) && !base.manual) {
        // 시리즈 한 줄 → 읽은 권부터 고르고 그 권의 쪽수를 넣음
        const info = r.isbn ? isbnCache()[r.isbn] : null;
        const sv = info ? seriesVol(info) : null;
        const q = sv && sv.ser.id === base.id ? sv.vt : info && authorRel(info.a, base.a) === 'match' && !HANGUL.test(info.t) === (base.lang === 'en') ? tidyVol(cleanTitle(info.t)) : '';
        this.openVol(base.id, { via: r.via, isbn: r.isbn, q, pg: info ? info.pg : 0, then: 'pages' });
        return;
      }
    }
    const src = o.res ? { kind: 'res', whole: !!o.whole } : o.vol ? Object.assign({ kind: 'vol' }, o.vol) : o.man ? Object.assign({ kind: 'man' }, o.man) : { kind: 'id', id: o.id };
    const prev = o.prev !== undefined ? o.prev : s.sheet;
    const ps = Object.assign({}, s, { pgSrc: src });
    const tb = this.pgTarget(ps), cu = tb.id ? this.pageInfo(s).cur[tb.id] : null;
    const left = tb.total ? Math.max(1, tb.total - (cu ? cu.sum : 0)) : 0;
    // 기본 쪽수 = 책 끝 쪽수 (읽는 중이면 남은 쪽수) · 쪽수 모르는 책은 지난번만큼, 처음이면 빈칸
    const n0 = left || (cu && cu.lastPg ? cu.lastPg : '');
    this.setState({ sheet: 'pg', pgSrc: src, pgPrev: prev, pgDate: o.date || (s.tab === 'log' && !o.res && !o.vol ? s.dayISO : TODAY),
      pgN: String(n0), pgErr: '', volId: o.vol ? null : s.volId, volThen: '', toast: null, pgCustom: '' });
  }
  // 쪽수 넣는 책: { id (아직 없는 새 책이면 ''), b (보여 줄 책), total }
  pgTarget(s) {
    s = s || this.state;
    const src = s.pgSrc || {};
    if (src.kind === 'res' && s.res) {
      const r = s.res, isNew = r.origId === 'N1', base = this.resBook();
      const id = this.findExtraId(base.t, isNew ? null : base.id) || (isNew ? '' : base.id);
      const b = id ? this.book(id, s) || base : base;
      return { id, b, total: this.pages(b, s) || 0 };
    }
    if (src.kind === 'man') {
      // 직접 입력한 책: 기타에 같은 제목이 있으면 그 책 (이어서 읽기), 없으면 저장할 때 새로 만듦
      const exId = this.findExtraId(src.t, null), ex = exId ? this.book(exId, s) : null;
      const b = ex || Object.assign({}, NONE_BASE, { t: src.t, lang: src.lang, lv: src.lv, pg: src.pg });
      return { id: ex ? exId : '', b, total: this.pages(b, s) || 0 };
    }
    if (src.kind === 'vol') {
      const ser = this.book(src.serId, s);
      const old = ser ? Object.values(s.manual).find((m) => !m.ghost && m.link === ser.id && sameVol(m.t, src.t)) : null;
      const b = old || Object.assign({}, NONE_BASE, ser ? { t: src.t, lv: ser.lv, lang: ser.lang, pg: src.pg || ser.pg || 0 } : { t: src.t });
      return { id: old ? old.id : '', b, total: this.pages(b, s) || 0 };
    }
    const b = src.id ? this.book(src.id, s) : null;
    return { id: b ? b.id : '', b: b || NONE_BASE, total: b ? this.pages(b, s) || 0 : 0 };
  }
  savePages(o) {
    const s = this.state, src = s.pgSrc, force = !!(o && o.done);   // force = 쪽수 모르는 책을 다 읽음으로
    if (!src) return;
    let n = parseInt(String(s.pgN).replace(/[^0-9]/g, ''), 10) || 0;
    if (!(n > 0) && !force) { this.setState({ pgErr: '읽은 쪽수를 넣어 주세요' }); return; }
    const d = fromIso(s.pgDate);
    if (!d || dnum(d) > dnum(TODAY)) { this.setState({ pgErr: '날짜를 다시 골라 주세요 (오늘까지)' }); return; }
    // 1) 기록할 책 (처음 기록하는 책이면 이때 만듦)
    let patch = {}, id, tail = '', via = '';
    if (src.kind === 'res') {
      if (!s.res) return;
      const R = this.resolveRes(s);
      id = R.id; tail = R.tail; via = s.res.via;
      patch = { manual: R.manual, extra: R.extra, isbnMap: R.isbnMap || s.isbnMap };
    } else if (src.kind === 'man') {
      let manual = s.manual, extra = s.extra;
      id = this.findExtraId(src.t, null);
      if (!id) {
        id = 'M' + uid();
        manual = Object.assign({}, manual, { [id]: Object.assign({}, NONE_BASE, { id, t: src.t, a: '', lv: src.lv, pg: src.pg, lang: src.lang, manual: true, src: 'manual' }) });
        extra = [{ id, src: 'manual', added: TODAY }].concat(extra);
        tail = ' · 기타에 넣었어요';
      }
      const isbnMap = src.isbn ? this.rememberIsbn(s, src.isbn, id) : null;
      if (isbnMap) tail += ' · 이 바코드를 기억했어요';
      via = src.isbn ? 'scan' : 'list';
      patch = { manual, extra, isbnMap: isbnMap || s.isbnMap };
    } else if (src.kind === 'vol') {
      const V = this.resolveVol(s, src.t, src);
      if (!V) return;
      id = V.id; tail = V.tail; via = src.via || 'list';
      patch = { manual: V.manual, isbnMap: V.isbnMap || s.isbnMap };
    } else id = src.id;
    const s2 = Object.assign({}, s, patch), b = this.book(id, s2);
    if (!b) return;
    const total = this.pages(b, s2) || 0, cu = this.pageInfo(s2).cur[id], sum = cu ? cu.sum : 0;
    if (total && sum < total && n > total - sum) n = total - sum;   // 책 끝을 넘지 않게
    // 2) 그날 읽은 쪽수 한 줄 · 책 끝까지 읽었으면 그날 다 읽음(1권)까지
    const t = now(), mk = Date.now();
    const parts = n > 0 ? (s.parts || []).concat([{ id: 'Q' + uid(), b: id, d, pg: n, t, mk }]) : s.parts;
    const key = b.lang === 'en' ? 'read' : 'kor', kind = key === 'read' ? '영책 ' : '한책 ';
    let reads = s.reads, entries = s.entries, pgFix = s.pgFix, text;
    if (force || (total && sum + n >= total)) {
      const arr = (s.reads[id] || []).concat([d]).sort();
      reads = Object.assign({}, s.reads, { [id]: arr });
      // 쪽수 정보 없는 책을 다 읽었으면 그동안 넣은 쪽수를 이 책 쪽수로 기억 (다음엔 끝까지 넣으면 바로 다 읽음 · 시리즈 한 줄은 빼고)
      if (!total && sum + n > 0 && !isSeries(b)) pgFix = Object.assign({}, s.pgFix, { [id]: sum + n });
      entries = s.entries.concat([{ id: 'p' + uid(), key, min: 0, pages: total || sum + n, level: b.lang === 'en' ? (b.lv || '') : '', time: t, mk: mk + 1, book: b.t, src: id, nth: arr.length, date: d, via }]);
      text = '‘' + b.t + '’ 다 읽음 · ' + fmtD(d) + (n ? ' ' + kind + n + '쪽' : '') + ' (모두 ' + (total || sum + n) + '쪽' + (arr.length > 1 ? ' · ' + arr.length + '번째' : '') + ')';
    } else {
      text = '‘' + b.t + '’ ' + fmtD(d) + ' ' + kind + n + '쪽 · ' + (total ? (sum + n) + ' / ' + total + '쪽' : '지금까지 ' + (sum + n) + '쪽');
    }
    const back = s.pgPrev === 'scan' || (src.kind === 'man' && src.back === 'scan') ? 'scan' : null;   // 바코드로 왔으면 바로 다음 책을 찍게
    this.setState(Object.assign({}, patch, {
      parts, reads, entries, pgFix, sheet: back, res: null, pgSrc: null, pgErr: '', volId: null, volQ: '', volIsbn: '', scanIsbn: '',
      scanCount: s.scanCount + (via === 'scan' ? 1 : 0),
      toast: { text: text + tail, snap: this.snap(s) },
    }));
  }
  // 쪽수 넣기를 닫음: 찍은 책 정보(또는 권 고르기)로 돌아감
  closePages() {
    const s = this.state, src = s.pgSrc || {};
    if (src.kind === 'man') this.setState({ sheet: 'manual', pgSrc: null, pgErr: '' });
    else if (src.kind === 'res' && s.res) this.setState({ sheet: s.pgPrev === 'result' ? 'result' : 'scan', pgSrc: null, pgErr: '' });
    else this.setState({ sheet: s.pgPrev === 'scan' ? 'scan' : null, pgSrc: null, pgErr: '', res: s.pgPrev === 'scan' ? null : s.res });
  }
  // 그만 읽기: 읽는 중에서 빼기 (그때까지 읽은 쪽수는 통계에 그대로)
  stopReading(id) {
    const s = this.state, b = this.book(id);
    if (!b || !this.pageInfo(s).cur[id]) return;
    const parts = (s.parts || []).concat([{ id: 'Q' + uid(), b: id, d: TODAY, pg: 0, t: now(), mk: Date.now(), stop: true }]);
    this.setState({ parts, sheet: s.sheet === 'pg' ? null : s.sheet, pgSrc: null, toast: { text: '‘' + b.t + '’ 그만 읽기 · 읽은 쪽수는 통계에 남아요', snap: this.snap(s) } });
  }
  // ---- 기록 고치기 (12/17): 기록 탭 줄마다 [연필] → 날짜 + 분(시간 기록) / 쪽수(쪽수 기록) / 책 쪽수(다 읽음)
  openEdit(o) { this.setState({ sheet: 'edit', ed: Object.assign({ err: '' }, o, { date: o.old, n: String(o.n || '') }) }); }
  closeEdit() { this.setState({ sheet: null, ed: null }); }
  setEd(p) { this.setState({ ed: Object.assign({}, this.state.ed, { err: '' }, p) }); }
  saveEdit() {
    const s = this.state, ed = s.ed;
    if (!ed) return;
    const n = parseInt(String(ed.n).replace(/[^0-9]/g, ''), 10);
    const nd = ed.date, moved = nd !== ed.old, md = (iso) => (+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10));
    if (dnum(nd) > dnum(TODAY)) { this.setEd({ err: '오늘 뒤 날짜는 고를 수 없어요' }); return; }
    const snap = this.snap(s);
    const done = (text) => this.setState(Object.assign({ sheet: null, ed: null, toast: { text, snap } }));
    if (ed.kind === 'time') {
      if (!(n > 0)) { this.setEd({ err: '몇 분인지 넣어 주세요' }); return; }
      this.setState({ entries: s.entries.map((e) => (e.id === ed.id ? Object.assign({}, e, { min: n, date: nd }) : e)) });
      done(ed.name + ' ' + fmt(n) + (moved ? ' · ' + md(nd) + ' 기록으로 옮겼어요' : '으로 고쳤어요'));
      return;
    }
    if (ed.kind === 'part') {
      if (!(n > 0)) { this.setEd({ err: '몇 쪽인지 넣어 주세요' }); return; }
      this.setState({ parts: (s.parts || []).map((p) => (p.id === ed.id ? Object.assign({}, p, { pg: n, d: nd }) : p)) });
      done('‘' + ed.name + '’ ' + n + '쪽' + (moved ? ' · ' + md(nd) + ' 기록으로 옮겼어요' : '으로 고쳤어요'));
      return;
    }
    // 다 읽음: 읽은 날짜 + 책 쪽수 (책 쪽수는 이 책의 다른 기록에도 그대로)
    //  쪽수를 넣다가 다 읽은 한 줄(ed.partId): 날짜는 둘 다 옮기고, 한 번에 다 읽었으면(ed.whole) 책 쪽수 = 그 쪽수, 나눠 읽던 끝이면 그날 쪽수만
    const patch = {};
    if (ed.partId && !(n > 0)) { this.setEd({ err: '몇 쪽인지 넣어 주세요' }); return; }
    if (moved) {
      const arr = (s.reads[ed.src] || []).slice(), i = arr.lastIndexOf(ed.old);
      if (i >= 0) { arr[i] = nd; arr.sort((x, y) => dnum(x) - dnum(y)); patch.reads = Object.assign({}, s.reads, { [ed.src]: arr }); }
      patch.entries = s.entries.map((e) => (e.id === ed.id ? Object.assign({}, e, { date: nd }) : e));
    }
    if (ed.partId) patch.parts = (s.parts || []).map((p) => (p.id === ed.partId ? Object.assign({}, p, { d: nd }, n > 0 ? { pg: n } : {}) : p));
    const b = this.book(ed.src);
    if (n > 0 && b && (!ed.partId || ed.whole) && n !== this.pages(b, s)) patch.pgFix = Object.assign({}, s.pgFix, { [ed.src]: n });
    if (ed.partId && !ed.whole && !moved && patch.parts && (s.parts || []).some((p) => p.id === ed.partId && p.pg !== n)) {
      this.setState(patch); done('‘' + ed.name + '’ 이날 ' + n + '쪽으로 고쳤어요'); return;
    }
    if (!moved && !patch.pgFix && !(ed.partId && (s.parts || []).some((p) => p.id === ed.partId && p.pg !== n))) { this.closeEdit(); return; }
    this.setState(patch);
    done('‘' + ed.name + '’ ' + (moved ? md(nd) + ' 다 읽음으로 옮겼어요' : '') + (patch.pgFix ? (moved ? ' · ' : '') + '책 쪽수 ' + n + '쪽' : ''));
  }
  delPart(pid) {
    const s = this.state;
    this.setState({ parts: (s.parts || []).filter((p) => p.id !== pid), toast: { text: '기록 1건을 지웠어요', snap: this.snap(s) } });
  }
  // 권 제목을 모르면 예전처럼 시리즈 한 줄에 기록
  volWhole() {
    const s = this.state, id = s.volId, fromRes = !!s.res && s.res.origId === id;
    if (s.volThen === 'pages') {
      this.setState({ sheet: s.volPrev, volId: null, volQ: '', volThen: '' });
      if (fromRes) this.openPages({ res: true, whole: true, prev: s.volPrev }); else this.openPages({ id, prev: s.volPrev });
      return;
    }
    this.setState({ sheet: s.volPrev, volId: null, volQ: '' });
    if (fromRes) this.recordRes({ whole: true }); else this.markRead(id, { whole: true });
  }
  volsRead(id) {
    const s = this.state;
    if (this._vrR !== s.reads || this._vrM !== s.manual) {
      const c = {};
      Object.values(s.manual).forEach((m) => { if (m.link && (s.reads[m.id] || []).length) c[m.link] = (c[m.link] || 0) + 1; });
      this._vr = c; this._vrR = s.reads; this._vrM = s.manual;
    }
    return (this._vr || {})[id] || 0;
  }
  // ---- 빌릴 책 · 빌린 책 (도서관)
  dday(iso) { return Math.round((new Date(iso + 'T12:00:00') - new Date(TODAY + 'T12:00:00')) / 86400000); }
  ddayText(n) { return n > 0 ? 'D-' + n : n === 0 ? '오늘' : (-n) + '일 지남'; }
  loanChip(id) {
    const L = (this.state.loans || {})[id];
    if (!L) return null;
    if (L.st === 'want') return { text: '빌릴 책', style: CHIP_LOAN };
    if (L.st === 'ill') return { text: '상호대차 신청함', style: CHIP_LOAN };
    if (L.st === 'arr') { const n = L.pick ? this.dday(L.pick) : 9; return { text: '상호대차 도착' + (L.pick ? ' · ' + this.ddayText(n) + '까지' : ''), style: n <= 1 ? CHIP_DUE : CHIP_LOAN }; }
    const n = this.dday(L.due);
    return { text: '빌린 책 · 반납 ' + this.ddayText(n), style: n <= 2 ? CHIP_DUE : CHIP_LOAN };
  }
  setLoans(fn, text) {
    const st = this.state, loans = Object.assign({}, st.loans || {});
    fn(loans);
    this.setState({ loans, toast: text ? { text, snap: this.snap(st) } : null });
  }
  loanAdd(ids) {
    const st = this.state, cur = st.loans || {}, add = ids.filter((id) => !cur[id]);
    if (!add.length) { this.setState({ fSel: {}, toast: { info: true, text: '이미 빌릴 책이나 빌린 책에 있어요' } }); return; }
    const loans = Object.assign({}, cur);
    add.forEach((id) => { loans[id] = { st: 'want', add: TODAY }; });
    this.setState({ loans, fSel: {}, toast: { text: '빌릴 책에 ' + add.length + '권 담았어요', snap: this.snap(st) } });
  }
  borrow(ids) {
    const st = this.state, loans = Object.assign({}, st.loans), due = addDays(TODAY, st.loanDays || 14);
    ids.forEach((id) => { if (loans[id]) loans[id] = { st: 'out', add: loans[id].add || TODAY, out: TODAY, due }; });
    this.setState({ loans, wSel: {}, toast: { text: ids.length + '권 빌렸어요 · ' + fmtD(due) + '까지 반납', snap: this.snap(st) } });
  }
  loanPatch(id, p, text) { this.setLoans((L) => { if (L[id]) L[id] = Object.assign({}, L[id], p); }, text); }
  loanDrop(id, text) { this.setLoans((L) => { delete L[id]; }, text); }
  cnAt(b, li) {
    const L = libSrc(b), g = callOf(L.id, li);
    return g && g.cn.length ? g.cn[0] + (g.sure ? '' : ' ?') : '';
  }
  findRow(b) {
    const s = this.state, n = (s.reads[b.id] || []).length, pg = this.pages(b), sel = !!s.fSel[b.id];
    const chips = libChips(b, this.isHome(b.id)).filter((c) => !/^(한글판|원서) /.test(c.text)).slice(0, 4);
    const lc = this.loanChip(b.id);
    if (lc) chips.unshift(lc);
    if (n) chips.unshift({ text: '읽음 ' + n + '회', style: CHIP_HOME });
    const vn = this.volsRead(b.id);
    if (vn) chips.unshift({ text: '이 시리즈 ' + vn + '권 읽음', style: CHIP_HOME });
    return {
      title: b.t, chips, hasChips: chips.length > 0,
      meta: [b.lang === 'en' ? '영책' : '한책', b.a, b.lv, pg ? pg + '쪽' : '', b.star ? '★' + b.star : ''].filter(Boolean).join(' · '),
      boxStyle: sel ? BOX_ON : BOX_OFF, boxMark: sel ? '✓' : '', on: sel,
      toggle: () => { const f = Object.assign({}, this.state.fSel); if (f[b.id]) delete f[b.id]; else f[b.id] = 1; this.setState({ fSel: f }); },
      toggleLabel: (sel ? '고른 것 취소 · ' : '고르기 · ') + b.t,
      open: () => this.openRes(b.id, 'search'),
    };
  }
  // 빌릴 책 한 줄: li = 지금 보는 도서관 (없으면 첫 소장 도서관)
  wantRow(b, li) {
    const s = this.state, L = s.loans[b.id] || {}, sel = !!s.wSel[b.id], near = nearLibs(b);
    this.wantCall(libSrc(b).id);
    const at = li != null ? li : near[0];
    const cn = at != null ? this.cnAt(b, at) : '';
    const other = near.filter((x) => x !== at).map((x) => { const c = this.cnAt(b, x); return c ? LIBS4[x] + ' ' + c : ''; }).filter(Boolean);
    const pg = this.pages(b);
    const ill = !near.length || L.st === 'ill' || L.st === 'arr';
    let status = '', due = false;
    if (L.st === 'ill') status = fmtD(L.ill) + ' 상호대차 신청 · 도착 문자가 오면 아래에서 찾을 기한을 골라 주세요';
    else if (L.st === 'arr') { const n = L.pick ? this.dday(L.pick) : null; status = L.pick ? '도착 · ' + fmtD(L.pick) + '까지 찾기 (' + this.ddayText(n) + ')' : '도착 · 찾을 기한을 골라 주세요'; due = n != null && n <= 1; }
    else if (!near.length) status = '근처 도서관에 없어요 · 상호대차 신청이나 구입';
    const canPick = !ill || L.st === 'arr';
    return {
      cn: cn ? (li == null && at != null ? LIBS4[at] + ' ' : '') + cn : '', title: b.t,
      meta: [b.lang === 'en' ? '영책' : '한책', b.lv, pg ? pg + '쪽' : '', (s.reads[b.id] || []).length ? '읽음 ' + s.reads[b.id].length + '회' : ''].filter(Boolean).join(' · '),
      other: other.length ? '다른 곳 · ' + other.join(' · ') : '', status, statusStyle: due ? 'color: #F04452; font-weight: 700' : 'color: #8B95A1',
      canPick, noPick: !canPick, boxStyle: sel ? BOX_ON : BOX_OFF, boxMark: sel ? '✓' : '',
      pick: () => { const w = Object.assign({}, this.state.wSel); if (w[b.id]) delete w[b.id]; else w[b.id] = 1; this.setState({ wSel: w }); },
      pickLabel: (sel ? '찾은 것 취소 · ' : '찾았어요 · ') + b.t,
      showIll: ill && L.st !== 'ill' && L.st !== 'arr', illGo: () => this.loanPatch(b.id, { st: 'ill', ill: TODAY }, '‘' + b.t + '’ 상호대차 신청했어요'),
      showArr: L.st === 'ill' || L.st === 'arr', arrIso: L.pick || '', arrMin: TODAY, arrId: 'arr-' + b.id,
      arrChange: (e) => { const v = fromIso(e.target.value); if (v) this.loanPatch(b.id, { st: 'arr', pick: v }); },
      open: () => this.openRes(b.id, 'search'),
      remove: () => this.loanDrop(b.id, '‘' + b.t + '’ 빌릴 책에서 뺐어요'), removeLabel: b.t + ' 빌릴 책에서 빼기',
    };
  }
  outRow(b) {
    const s = this.state, L = s.loans[b.id], rs = s.reads[b.id] || [];
    const since = rs.filter((d) => d >= (L.out || '')), done = since.length > 0;
    return {
      title: b.t,
      meta: done ? '읽음 ' + fmtD(since[since.length - 1]) + (since.length > 1 ? ' · ' + since.length + '회' : '') : '아직 안 읽음',
      boxStyle: done ? BOX_ON : BOX_OFF, boxMark: done ? '✓' : '',
      act: () => (done ? this.unread(b.id) : this.markRead(b.id)), actLabel: done ? '읽음 취소 · ' + b.t : '오늘 읽음 · ' + b.t,
      dueIso: L.due, dueMin: L.out || TODAY, dueId: 'due-' + b.id,
      dueChange: (e) => { const v = fromIso(e.target.value); if (v) this.loanPatch(b.id, { due: v }, '반납일을 ' + fmtD(v) + '로 바꿨어요'); },
      give: () => this.loanDrop(b.id, '‘' + b.t + '’ 반납했어요'), giveLabel: b.t + ' 반납',
      open: () => this.openRes(b.id, 'search'),
    };
  }
  card(it, done, libView, multi, li) {
    const s = this.state, b = this.book(it.id), pg = this.pages(b);
    const rs = s.reads[b.id] || [];
    if (!done) this.wantCall(b.id);
    let chips = [], meta, dateLabel = '';
    if (done) {
      const last = rs[rs.length - 1];
      meta = [b.a, pg ? pg + '쪽' : ''].filter(Boolean).join(' · ');
      dateLabel = (rs.length > 1 ? rs.length + '번 읽음 · ' : '') + (rs.length > 1 ? '마지막 ' : '읽은 날 ') + fmtD(last);
      if (b.lv) chips.push({ text: b.lv, style: b.lang === 'en' ? CHIP_LV : CHIP_LVK });
      if (this.isHome(b.id)) chips.push({ text: '우리집 책', style: CHIP_HOME });
      const places = this.placeOf(b.id);
      places.slice(0, 3).forEach((p) => chips.push({ text: p, style: CHIP_TAG }));
      if (places.length > 3) chips.push({ text: '외 ' + (places.length - 3) + '곳', style: CHIP });
    } else {
      const parts = b.manual ? [b.src === 'scan' ? '바코드' : b.src === 'search' ? '찾기' : '직접 입력', b.a || (b.lang === 'en' ? '영책' : '한책'), b.lv] : [b.a, b.cat, b.lv];
      parts.push(pg ? pg + '쪽' : '쪽수 정보 없음');
      if (b.star) parts.push('★' + b.star);
      if (b.rev) parts.push('리뷰 ' + b.rev);
      meta = parts.filter(Boolean).join(' · ');
      chips = libChips(b, this.isHome(b.id));
      if (libView && li != null) chips = chips.filter((c) => c.lib == null);      // 도서관 하나를 골라 보는 중이라 다른 도서관 청구기호 칩은 뺌 (한 화면에 더 많이)
      // 시리즈 한 줄: 그 시리즈에서 읽은 권 수 (시리즈 전체를 읽음으로 치지 않음)
      const vn = this.volsRead(b.id);
      if (vn) chips.unshift({ text: '이 시리즈 ' + vn + '권 읽음', style: CHIP_HOME });
      if (multi && it.tags.length) chips = it.tags.map((t) => ({ text: t, style: CHIP_TAG })).concat(chips);
      if (it.src) chips.unshift({ text: it.src === 'import' ? '읽은책 목록에서 가져옴' : ({ scan: '바코드 · ', search: '찾기 · ', manual: '직접 입력 · ' }[it.src] || '') + fmtD(it.added) + ' 담음', style: CHIP_TAG });
    }
    const lc = this.loanChip(b.id);
    if (lc) chips.unshift(lc);
    return {
      title: (!done && !libView && it.rank ? it.rank + '. ' : '') + b.t, meta, chips, hasChips: chips.length > 0, dateLabel,
      editDates: () => this.setState({ sheet: 'dates', dateId: b.id, dateSnap: this.snap(this.state), toast: null }),
      cn: libView && !done ? (li != null ? (this.cnAt(b, li) || '청구기호 모름 · 분류 ' + ((libSrc(b).libs || []).find((x) => x[0] === li) || [0, '?'])[1]) : b.libs[0] ? this.cnText(b) : '') : '',
      boxStyle: done
        ? 'width: 26px; height: 26px; border-radius: 13px; background: #0CA678; color: #FFFFFF; font-size: 16px; display: flex; align-items: center; justify-content: center'
        : 'width: 24px; height: 24px; border-radius: 12px; border: 2px solid #D1D6DB; background: #FFFFFF',
      boxMark: done ? '✓' : '',
      act: () => (done ? this.unread(b.id) : this.markRead(b.id)),
      actLabel: done ? (rs.length > 1 ? '마지막 읽음 취소' : '다시 읽을 책으로 되돌리기') : '오늘 읽음으로 표시',
      showAgain: done, again: () => this.markRead(b.id),
      // 목록에서 바로 빌릴 책에 담기/빼기 (오른쪽 책갈피)
      showLoan: !done, loanOn: !!(s.loans || {})[b.id],
      loanIcon: (s.loans || {})[b.id] ? 'currentColor' : 'none',
      loanStyle: (s.loans || {})[b.id] ? 'color: #0CA678' : 'color: #B0B8C1',
      loanLabel: !(s.loans || {})[b.id] ? '빌릴 책에 담기 · ' + b.t : s.loans[b.id].st === 'out' ? '빌린 책 · ' + b.t : '빌릴 책에서 빼기 · ' + b.t,
      loanGo: () => {
        const L = (this.state.loans || {})[b.id];
        if (!L) this.loanAdd([b.id]);
        else if (L.st === 'out') this.setState({ toast: { info: true, text: '‘' + b.t + '’ 빌린 책이에요 · ' + fmtD(L.due) + '까지 반납' } });
        else this.loanDrop(b.id, '‘' + b.t + '’ 빌릴 책에서 뺐어요');
      },
      canRemove: !done && s.lang === 'etc',
      removeLabel: b.t + ' 목록에서 빼기',
      remove: () => {
        const st = this.state;
        this.setState({ extra: st.extra.filter((x) => x.id !== b.id), toast: { text: '‘' + b.t + '’ 기타에서 뺐어요', snap: this.snap(st) } });
      },
    };
  }
  renderVals() {
    const s = this.state;
    TODAY = isoToday();
    const todayE = s.entries.filter((e) => (e.date || TODAY) === s.dayISO);
    const sumMin = (k) => todayE.filter((e) => e.key === k).reduce((t, e) => t + e.min, 0);
    const PI = this.pageInfo(s);
    const dayPg = { read: 0, kor: 0 }, dayDone = {};
    PI.ev.forEach((e) => {
      if (e.d !== s.dayISO) return;
      const b = this.book(e.id); if (!b) return;
      dayPg[b.lang === 'en' ? 'read' : 'kor'] += e.pg;
      if (e.done) (dayDone[e.id] || (dayDone[e.id] = [])).push(e);
    });
    const sumPg = (k) => dayPg[k] || 0;
    const enKeys = ['jip', 'video', 'audio', 'read'];
    const enMin = enKeys.reduce((t, k) => t + sumMin(k), 0);
    const enGoal = enKeys.reduce((t, k) => t + s.goals[k], 0);
    const pill = (on) => (on ? ON : OFF);
    const v = {};

    // ---- 기록
    const d = new Date(s.dayISO + 'T12:00:00');
    const back = Math.round((new Date(TODAY + 'T12:00:00') - d) / 86400000);
    v.isLog = s.tab === 'log';
    v.dayLabel = fmtD(s.dayISO) + ' (' + DAYS[d.getDay()] + ')';
    v.dayBadge = back <= 0 ? '오늘' : back === 1 ? '어제 기록 중' : back + '일 전 기록 중';
    v.prevDay = () => this.setState({ dayISO: addDays(this.state.dayISO, -1) });
    v.nextDay = () => { const n = addDays(this.state.dayISO, 1); if (n <= TODAY) this.setState({ dayISO: n }); };
    v.enTotal = fmt(enMin); v.koTotal = fmt(sumMin('kor'));
    v.enPct = pct(enMin, enGoal) + '%'; v.koPct = pct(sumMin('kor'), s.goals.kor) + '%';
    v.cards = ACTS.map((a, i) => {
      const pg = sumPg(a.key);
      return {
        groupTitle: i === 0 ? '영어' : a.key === 'kor' ? '한글' : '',
        name: a.name, color: a.color, soft: a.soft, ink: a.ink,
        total: fmt(sumMin(a.key)) + (pg ? ' · ' + pg + '쪽' : ''),
        // 시간은 레벨 없이 그날 전체 시간만 (영책·한책 쪽수는 읽은 책의 레벨로 따로 셈)
        quick: QUICK.map((q) => ({
          label: '+' + q + '분',
          add: () => {
            const st = this.state;
            const e = { id: uid(), key: a.key, min: q, pages: 0, level: '', time: now(), date: st.dayISO };
            this.setState({ entries: st.entries.concat([e]),
              toast: { text: a.name + ' ' + q + '분 기록됨', snap: this.snap(st) } });
          },
        })),
        hint: '',
      };
    });
    v.copyYesterday = () => {
      const st = this.state, prev = addDays(st.dayISO, -1);
      const list = st.entries.filter((e) => !e.src && e.date === prev && e.min).map((e) => ({
        id: uid(), key: e.key, min: e.min, pages: 0, level: e.level, time: now(), date: st.dayISO }));
      if (!list.length) { this.setState({ toast: { info: true, text: '어제는 시간 기록이 없어요' } }); return; }
      this.setState({ entries: st.entries.concat(list), toast: { text: '어제 기록 ' + list.length + '건을 그대로 넣었어요', snap: this.snap(st) } });
    };
    // 그날 기록: 시간 · 다 읽은 책 · 나눠 읽은 쪽수 · 그만 읽기 (시각 순)
    const dayParts = (s.parts || []).filter((p) => p.d === s.dayISO);
    const partEv = {}; PI.ev.forEach((e) => { if (e.part) partEv[e.part.id] = e; });
    const line = [], paired = new Set();
    // 쪽수를 넣다가 끝까지 읽어 다 읽음이 된 경우(같이 저장된 '쪽수 기록' + '다 읽음')는 한 줄로 (12/20: Mr Wolf's Week 32쪽이 두 줄로 보였음)
    const pairOf = (e) => dayParts.find((p) => !p.stop && p.b === e.src && !paired.has(p.id)
      && ((p.mk && e.mk && e.mk - p.mk >= 0 && e.mk - p.mk <= 3000) || (!!p.t && p.t === e.time)));
    todayE.forEach((e) => {
      const a = ACTS.find((x) => x.key === e.key);
      let pg = e.pages, split = false;
      if (e.src && dayDone[e.src] && dayDone[e.src].length) { const de = dayDone[e.src].shift(); pg = de.pg; split = de.split; }
      const kind = e.key === 'read' ? '영책 ' : '한책 ', nth = e.nth > 1 ? ' (' + e.nth + '번째)' : '';
      const eb = e.src ? this.book(e.src) : null;
      const pp = e.src && split ? pairOf(e) : null;
      if (pp) {
        paired.add(pp.id);
        const pe = partEv[pp.id], from = pe ? pe.at - pp.pg + 1 : 1, whole = from <= 1, tot = pp.pg + (pg || 0);
        line.push({
          time: e.time || pp.t || '', color: a.color, canEdit: !!eb,
          text: kind + tot + '쪽 · ' + e.book + nth + (whole ? '' : ' (' + from + '~' + (from + tot - 1) + '쪽 · 다 읽음)'),
          edit: () => this.openEdit({ kind: 'done', id: e.id, src: e.src, name: e.book, old: e.date || TODAY, partId: pp.id, whole,
            n: whole && eb ? this.pages(eb) || pp.pg : pp.pg }),
          del: () => {
            const st = this.state, reads = Object.assign({}, st.reads);
            if (reads[e.src]) {
              const arr = reads[e.src].slice(); const i = arr.lastIndexOf(e.date || TODAY);
              if (i >= 0) arr.splice(i, 1);
              if (arr.length) reads[e.src] = arr; else delete reads[e.src];
            }
            this.setState({ entries: st.entries.filter((x) => x.id !== e.id), parts: (st.parts || []).filter((x) => x.id !== pp.id), reads,
              toast: { text: '‘' + e.book + '’ 다 읽은 기록을 지웠어요', snap: this.snap(st) } });
          },
        });
        return;
      }
      line.push({
        time: e.time || '', color: a.color, canEdit: !e.src || !!eb,
        edit: () => this.openEdit(!e.src ? { kind: 'time', id: e.id, name: a.name, old: e.date || TODAY, n: e.min }
          : { kind: 'done', id: e.id, src: e.src, name: e.book, old: e.date || TODAY, n: eb ? this.pages(eb) : '', split }),
        // 나눠 읽던 책을 다 읽은 줄: 쪽수는 나눠 읽은 줄에 있으니 남은 쪽수만
        text: !e.book ? a.name + ' ' + fmt(e.min)
          : split ? '다 읽음 · ' + e.book + nth + (pg ? ' · ' + kind + pg + '쪽 더' : '')
          : kind + pg + '쪽 · ' + e.book + nth,
        del: () => {
          const st = this.state;
          const reads = Object.assign({}, st.reads);
          if (e.src && reads[e.src]) {
            const arr = reads[e.src].slice(); const i = arr.lastIndexOf(e.date || TODAY);
            if (i >= 0) arr.splice(i, 1);
            if (arr.length) reads[e.src] = arr; else delete reads[e.src];
          }
          this.setState({ entries: st.entries.filter((x) => x.id !== e.id), reads, toast: { text: '기록 1건을 지웠어요', snap: this.snap(st) } });
        },
      });
    });
    dayParts.forEach((p) => {
      if (paired.has(p.id)) return;
      const b = this.book(p.b); if (!b) return;
      const a = ACTS.find((x) => x.key === (b.lang === 'en' ? 'read' : 'kor')), pe = partEv[p.id];
      line.push({
        time: p.t || '', color: a.color,
        text: p.stop ? '그만 읽기 · ' + b.t : (b.lang === 'en' ? '영책 ' : '한책 ') + p.pg + '쪽 · ' + b.t + (pe ? ' (' + (pe.at - p.pg + 1) + '~' + pe.at + '쪽)' : ''),
        canEdit: !p.stop,
        edit: () => this.openEdit({ kind: 'part', id: p.id, src: p.b, name: b.t, old: p.d, n: p.pg }),
        del: () => this.delPart(p.id),
      });
    });
    line.sort((x, y) => cmp(y.time, x.time));
    v.logTitle = (back <= 0 ? '오늘' : fmtD(s.dayISO)) + ' 기록 ' + line.length + '건';
    v.openScanLog = () => this.setState({ sheet: 'scan', res: null, scanCount: 0, toast: null });
    v.timeline = line;
    // 읽는 중인 책 (나눠 읽는 책) — 누르면 바코드 없이 쪽수 넣기
    v.reading = Object.keys(PI.cur).map((id) => {
      const cu = PI.cur[id], b = this.book(id); if (!b) return null;
      const p = cu.total ? Math.min(100, Math.round((cu.sum / cu.total) * 100)) : 0;
      return {
        last: cu.last, title: b.t, prog: (b.lang === 'en' ? '영책 · ' : '한책 · ') + this.progText(cu), since: fmtD(cu.from) + '부터 · 마지막 ' + fmtD(cu.last),
        bar: 'height: 100%; width: ' + p + '%; background: #0CA678; border-radius: 3px', hasBar: !!cu.total,
        open: () => this.openPages({ id }),
      };
    }).filter(Boolean).sort((x, y) => cmp(y.last, x.last));
    v.hasReading = v.reading.length > 0;
    v.closeSheet = () => this.setState({ sheet: null, askId: null, scanIsbn: '' });

    // ---- 통계
    v.isStats = s.tab === 'stats';
    // 주 = 이번 주 월요일 ~ 일요일 (오늘까지 센 것)
    // ‹ › 로 지난 날·주·달·해도 봄 (off = 몇 칸 전) · 지난 기간은 그 기간 전체, 지금 기간은 오늘까지
    const off = Math.max(0, s.statOff || 0);
    const wOff = (new Date(TODAY + 'T12:00:00').getDay() + 6) % 7;
    const dD = addDays(TODAY, -off);
    const w0 = addDays(TODAY, -wOff - 7 * off), w6 = addDays(w0, 6);
    const mD = new Date(+TODAY.slice(0, 4), +TODAY.slice(5, 7) - 1 - off, 1, 12);
    const m0 = isoOf(mD), m1 = isoOf(new Date(mD.getFullYear(), mD.getMonth() + 1, 0, 12));
    const yy = +TODAY.slice(0, 4) - off, y0 = yy + '-01-01', y1 = yy + '-12-31';
    const upTo = (e) => (e < TODAY ? e : TODAY);
    const RG = { day: [dD, dD], week: [w0, upTo(w6)], month: [m0, upTo(m1)], year: [y0, upTo(y1)] }[s.statTab];
    const range = [dnum(RG[0]), dnum(RG[1])];
    const days = Math.round((new Date(RG[1] + 'T12:00:00') - new Date(RG[0] + 'T12:00:00')) / 86400000) + 1;
    const inR = s.entries.filter((e) => !e.src && e.date >= RG[0] && e.date <= RG[1]);
    const mins = {}; ACTS.forEach((a) => { mins[a.key] = inR.filter((e) => e.key === a.key).reduce((t, e) => t + e.min, 0); });
    const T = new Date(TODAY + 'T12:00:00');
    // 목표 대비 %는 시간 기록을 시작한 날부터 센 날수로 (앱 쓰기 전 날까지 목표에 넣지 않음)
    const firstT = s.entries.reduce((m, e) => (!e.src && e.date && (!m || e.date < m) ? e.date : m), '');
    const from = firstT > RG[0] ? firstT : RG[0];
    const goalDays = Math.max(1, Math.round((new Date(RG[1] + 'T12:00:00') - new Date(from + 'T12:00:00')) / 86400000) + 1);
    const src = { days: goalDays, min: mins, pages: { read: 0, kor: 0 }, books: 0,
      period: s.statTab === 'day' ? fmtD(dD) + ' (' + DAYS[new Date(dD + 'T12:00:00').getDay()] + ')' + (off ? '' : ' · 오늘')
        : s.statTab === 'week' ? fmtD(w0) + ' (월) ~ ' + fmtD(w6) + ' (일)' + (off ? '' : ' · ' + (wOff + 1) + '일째')
        : s.statTab === 'month' ? mD.getFullYear() + '년 ' + (mD.getMonth() + 1) + '월 (' + days + '일)'
        : yy + '년 (' + days + '일)' };
    const hist = { read: 0, kor: 0, n: 0, ln: { en: 0, ko: 0 }, lvp: { en: {}, ko: {} }, lvb: { en: {}, ko: {} }, mon: {} };
    // 쪽수는 읽은 날마다 (나눠 읽은 쪽수 포함, 레벨은 읽은 책의 잠수네 레벨) · 권수는 다 읽은 날에 다 읽을 때마다 1권
    PI.ev.forEach((e) => {
      const dn = dnum(e.d);
      if (dn < range[0] || dn > range[1]) return;
      const b = this.book(e.id); if (!b) return;
      const k = b.lang === 'en' ? 'read' : 'kor';
      hist[k] += e.pg;
      const lm = /^(JK|J)(\d+)/.exec(String(b.lv || '').toUpperCase());
      const lvName = lm && (lm[1] === 'JK') === (b.lang === 'ko') ? lm[1] + (+lm[2]) : '모름';
      const lp = hist.lvp[b.lang === 'en' ? 'en' : 'ko'];
      lp[lvName] = (lp[lvName] || 0) + e.pg;
      const mo = e.d.slice(0, 7);
      const mm = hist.mon[mo] || (hist.mon[mo] = { ko: 0, kp: 0, en: 0, ep: 0 });
      if (b.lang === 'en') mm.ep += e.pg; else mm.kp += e.pg;
      if (!e.done) return;
      hist.n += 1;
      const lg = b.lang === 'en' ? 'en' : 'ko';
      hist.ln[lg] += 1;
      hist.lvb[lg][lvName] = (hist.lvb[lg][lvName] || 0) + 1;
      if (b.lang === 'en') mm.en += 1; else mm.ko += 1;
    });
    src.pages = { read: hist.read, kor: hist.kor };
    // 권수 = 그 기간에 다 읽은 횟수 (12/13 요청: 같은 책을 두 번 다 읽으면 2권 → 하루 권수를 더하면 주·월 권수와 같음)
    const nk = (x) => x.toLocaleString('ko-KR') + '권';
    v.distinctCount = nk(hist.n);
    v.enBooks = nk(hist.ln.en); v.koBooks = nk(hist.ln.ko);
    v.allBooks = nk(hist.n); v.allPages = (hist.read + hist.kor).toLocaleString('ko-KR') + '쪽';
    v.statNote = '3월부터 잠수네 기록 포함';
    v.statTabs = [['day', '일'], ['week', '주'], ['month', '월'], ['year', '년']].map(([k, l]) => ({ label: l, style: s.statTab === k ? SEG_ON : SEG_OFF, pick: () => this.setState({ statTab: k, statOff: 0 }) }));
    v.period = src.period;
    v.statPrev = () => this.setState({ statOff: off + 1 });
    v.statNext = () => this.setState({ statOff: Math.max(0, off - 1) });
    v.statNextStyle = off ? 'color: #191F28' : 'color: #D1D6DB; pointer-events: none';
    v.statIsPast = off > 0;
    v.statToday = () => this.setState({ statOff: 0 });
    const sEn = enKeys.reduce((t, k) => t + src.min[k], 0);
    v.sEnTotal = fmt(sEn); v.sKoTotal = fmt(src.min.kor);
    v.sEnPct = pct(sEn, enGoal * src.days) + '%'; v.sKoPct = pct(src.min.kor, s.goals.kor * src.days) + '%';
    v.goalBasis = s.statTab === 'day' ? (off ? '하루 목표 기준' : '오늘 목표 기준') : '하루 목표 × ' + src.days + '일' + (from > RG[0] ? ' (' + fmtD(from) + '부터)' : '');
    v.goalRows = ACTS.map((a) => {
      const goal = s.goals[a.key] * src.days, val = src.min[a.key], p = pct(val, goal);
      return {
        name: a.name, pct: p + '%', ink: p >= 100 ? '#087F5B' : '#191F28',
        detail: fmt(val) + ' / 목표 ' + fmt(goal) + (p >= 100 ? ' · 달성' : ''),
        bar: 'height: 100%; width: ' + Math.min(100, p) + '%; background: ' + a.color + '; border-radius: 5px',
      };
    });
    v.toSettings = () => this.setState({ tab: 'settings' });
    const nf = (x) => x.toLocaleString('ko-KR');
    v.readPages = nf(src.pages.read) + '쪽'; v.koPages = nf(src.pages.kor) + '쪽';
    // 영책·한책 레벨별 쪽수·권수 (고른 기간) — 레벨은 읽은 책의 잠수네 레벨 · 쪽수/권수는 아래 전체 표와 같은 버튼 상태
    const pms = s.lvMeasure === 'b' ? 'b' : 'p', pUnit = pms === 'b' ? '권' : '쪽';
    const lvSet = (lang, name) => {
      const m = {};
      if (pms === 'b') Object.assign(m, hist.lvb[lang]);
      else Object.assign(m, hist.lvp[lang]);
      const ks = Object.keys(m).filter((k) => m[k] > 0).sort((x, y) => m[y] - m[x] || (x === '모름') - (y === '모름'));
      const tot = ks.reduce((t, k) => t + m[k], 0);
      if (!tot) return null;
      const lv = ks.slice(0, 3).map((k) => [k, Math.round((m[k] / tot) * 100), m[k]]);
      const rest = ks.slice(3).reduce((t, k) => t + m[k], 0);
      if (rest) lv.push(['그 외', Math.round((rest / tot) * 100), rest]);
      return { title: name + ' 레벨별 ' + (pms === 'b' ? '권수' : '쪽수') + ' · ' + nf(tot) + pUnit,
        detail: ks.map((k) => k + ' ' + nf(m[k]) + pUnit).join(' · '),
        bars: lv.map(([l, p, x], i) => ({ label: p >= 12 ? l + ' ' + (pms === 'b' ? x + '권' : p + '%') : '',
          style: 'width: ' + p + '%; background: ' + (LEVEL_COLORS[i] || '#E5E8EB') + '; color: ' + (i === 0 ? '#FFFFFF' : '#0B3D2C') + '; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center' })) };
    };
    v.levelSets = [lvSet('en', '영책'), lvSet('ko', '한책')].filter(Boolean);
    // 쪽수는 있는데 다 읽은 책이 없는 기간에 [권수]를 고르면 → 안내 한 줄 (버튼은 남겨서 [쪽수]로 돌아올 수 있게)
    v.levelHas = hist.read + hist.kor > 0 || v.levelSets.length > 0;
    v.levelEmpty = v.levelSets.length ? '' : '이 기간에 다 읽은 책이 없어요 (읽는 중인 책은 다 읽은 날에 셈)';
    v.pMeasures = [['p', '쪽수'], ['b', '권수']].map(([k, l]) => ({ label: l, style: pms === k ? SEG_ON : SEG_OFF, pick: () => this.setState({ lvMeasure: k }) }));
    v.showCum = s.statTab === 'year';
    let ckp = 0, cep = 0;
    Object.values(hist.mon).forEach((x) => { ckp += x.kp; cep += x.ep; });
    v.cumHead = TODAY.slice(0, 4) + '년 누적';
    v.cumLine1 = '다 읽은 책 ' + nf(hist.n) + '권';
    v.cumLine2 = '한글 ' + nf(ckp) + '쪽 · 영어 ' + nf(cep) + '쪽';
    v.monthRows = Object.keys(hist.mon).sort().map((mo) => {
      const x = hist.mon[mo];
      return { m: (+mo.slice(5)) + '월', ko: nf(x.kp) + '쪽', en: nf(x.ep) + '쪽' };
    });
    // (월별 시간 표는 12/7 요청으로 뺌 — 시간 합계는 엑셀 '월별 요약'에)
    // ---- 레벨 × 월 표 (기간 선택과 상관없이 기록 전체) — 쪽수·권수만 (읽은 횟수는 시트에만 두고 앱에선 안 보임)
    {
      const ms = s.lvMeasure === 'b' ? 'b' : 'p';
      const L = this.levelStats(s.lvLang);
      const val = (c) => (!c ? 0 : ms === 'b' ? c.n : c.p);
      const unit = ms === 'b' ? '권' : '쪽';
      let mx = 1;
      L.months.forEach((mo) => L.levels.forEach((lv) => { mx = Math.max(mx, val(L.grid[mo][lv])); }));
      const TD = 'padding: 7px 6px; text-align: right; white-space: nowrap; border-bottom: 1px solid #F2F4F6; ';
      const heat = (x) => {
        if (!x) return TD + 'color: #D1D6DB';
        const a = 0.1 + 0.6 * (x / mx);
        return TD + 'background: rgba(12,166,120,' + a.toFixed(2) + '); color: ' + (a > 0.45 ? '#FFFFFF' : '#0B3D2C') + '; font-weight: 700';
      };
      const yr = TODAY.slice(0, 4);
      const mName = (mo) => (mo.slice(0, 4) !== yr ? mo.slice(2, 4) + '년 ' : '') + (+mo.slice(5)) + '월';
      v.lvHead = L.levels.map((lv) => ({ label: lv }));
      v.lvRows = L.months.map((mo) => ({
        m: mName(mo),
        cells: L.levels.map((lv) => { const x = val(L.grid[mo][lv]); return { v: x ? nf(x) : '·', style: heat(x) }; }),
        total: nf(val(L.rowT[mo])),
      }));
      v.lvTotCells = L.levels.map((lv) => ({ v: nf(val(L.colT[lv])) }));
      v.lvTotal = nf(val(L.all));
      v.lvHas = L.months.length > 0;
      v.lvSpan = L.months.length ? mName(L.months[0]) + '~' + mName(L.months[L.months.length - 1]) + ' 전체 · ' + unit : '';
      v.lvLangs = [['en', '영책 (J)'], ['ko', '한책 (JK)']].map(([k, l]) => ({ label: l, style: s.lvLang === k ? SEG_ON : SEG_OFF, pick: () => this.setState({ lvLang: k }) }));
      v.lvMeasures = [['p', '쪽수'], ['b', '권수']].map(([k, l]) => ({ label: l, style: ms === k ? SEG_ON : SEG_OFF, pick: () => this.setState({ lvMeasure: k }) }));
      const totP = L.all.p || 1;
      v.lvSums = L.levels.map((lv, i) => {
        const c = L.colT[lv], p = Math.round((c.p / totP) * 100);
        return { lv, line: nf(c.p) + '쪽 · ' + nf(c.n) + '권', pct: p + '%',
          bar: 'height: 100%; width: ' + Math.max(2, p) + '%; background: ' + (lv === '모름' ? '#D1D6DB' : '#0CA678') + '; border-radius: 4px' };
      });
      v.lvSumHead = (s.lvLang === 'en' ? '영어' : '한글') + ' 레벨별 합계 · ' + nf(L.all.p) + '쪽 · ' + nf(L.all.n) + '권';
    }
    v.exportXlsx = () => {
      this.setState({ toast: { info: true, text: '엑셀 파일을 만드는 중이에요…' } });
      this.props.api.xlsx().then(() => this.setState({ toast: { info: true, text: '엑셀 파일을 내려받았어요 · 읽은 기록·시간 기록·월별 요약·레벨별 월별·책별' } }),
        (e) => this.setState({ toast: { info: true, text: '엑셀을 받지 못했어요 · ' + e.message } }));
    };

    // ---- 책 리스트
    v.isList = s.tab === 'list';
    const reset = { week: 0, view: 'order', more: PAGE };
    v.langBtns = [['en', '영책'], ['ko', '한책']].map(([k, l]) => ({
      label: l, on: s.lang === k, style: s.lang === k ? 'background: #FFFFFF; color: #0CA678; box-shadow: 0 1px 3px rgba(0,0,0,.12)' : 'background: transparent; color: #8B95A1',
      pick: () => this.setState(Object.assign({ lang: k }, reset)) }));
    v.etcOn = s.lang === 'etc';
    v.etcStyle = v.etcOn ? 'background: #FFFFFF; color: #0CA678; box-shadow: 0 1px 3px rgba(0,0,0,.12)' : 'background: transparent; color: #8B95A1';
    v.pickEtc = () => this.setState(Object.assign({ lang: 'etc' }, reset));
    v.isEtc = s.lang === 'etc';
    const inDone = s.ltab === 'done';
    v.hasSubs = s.lang !== 'etc' && !inDone;
    v.subs = s.lang === 'en'
      ? EN_SUBS.map((k) => ({ label: ECN[k], on: s.ensub === k, style: pill(s.ensub === k), pick: () => this.setState(Object.assign({ ensub: k }, reset)) }))
      : [['bw', '베스트·위클리'], ['gj', '고전']].map(([k, l]) => ({ label: l, on: s.kosub === k, style: pill(s.kosub === k), pick: () => this.setState(Object.assign({ kosub: k }, reset)) }));
    v.showScope = s.lang === 'ko' && !inDone;
    v.scopeLabel = s.grades.join('·') + (s.kosub === 'bw' && s.kobw === 'w' ? ' · 플랜' + s.plans.join('·') : '');
    v.scopeGo = () => this.setState({ tab: 'settings' });
    v.hasSeg = s.lang === 'ko' && s.kosub === 'bw' && !inDone;
    v.segs = [['w', '위클리'], ['b', '베스트']].map(([k, l]) => ({ label: l, on: s.kobw === k, style: s.kobw === k ? SEG_ON : SEG_OFF, pick: () => this.setState(Object.assign({ kobw: k }, reset)) }));
    v.hasSubs2 = s.lang === 'en' && s.ensub === 'best' && !inDone;
    v.subs2 = BEST_SUBS.map((k) => ({ label: ECN[k] + ' 베스트', on: s.ebest === k,
      style: s.ebest === k ? 'border: none; background: #191F28; color: #FFFFFF; font-weight: 700' : 'border: 1px solid #D1D6DB; background: #F2F4F6; color: #4E5968',
      pick: () => this.setState(Object.assign({ ebest: k }, reset)) }));
    const weeklyScope = s.lang === 'ko' && s.kosub === 'bw' && s.kobw === 'w';
    v.isWeekly = weeklyScope && !inDone;
    const wkMax = Math.max(4, ...DATA.KW.filter((k) => k[3] === s.month).map((k) => k[4]));
    v.monthLabel = s.month + '월';
    v.prevMonth = () => this.setState({ month: s.month === 1 ? 12 : s.month - 1, week: 0, more: PAGE });
    v.nextMonth = () => this.setState({ month: s.month === 12 ? 1 : s.month + 1, week: 0, more: PAGE });
    v.weeks = Array.from({ length: wkMax + 1 }, (_, w) => w).map((w) => ({ label: w ? w + '주' : '전체', style: pill(s.week === w), pick: () => this.setState({ week: w, more: PAGE }) }));
    v.hasLevels = s.lang === 'en' && !inDone;
    const togLv = (l) => {
      const cur = this.state.elv;
      this.setState({ elv: cur.includes(l) ? cur.filter((x) => x !== l) : cur.concat([l]).sort((x, y) => lvIdx(x) - lvIdx(y)), more: PAGE });
    };
    const moreOn = s.elv.filter((l) => LV_MORE.includes(l));
    v.lvBtns = [{ label: '전체', on: !s.elv.length, style: pill(!s.elv.length), pick: () => this.setState({ elv: [], more: PAGE }) }]
      .concat(LV_MAIN.map((l) => ({ label: l, on: s.elv.includes(l), style: pill(s.elv.includes(l)), pick: () => togLv(l) })))
      .concat([{ label: moreOn.length ? '기타 ' + moreOn.length : '기타 ' + (s.lvMoreOpen ? '▴' : '▾'), on: s.lvMoreOpen || moreOn.length > 0,
        style: moreOn.length ? ON : s.lvMoreOpen ? 'border: 1px solid #0CA678; background: #E6F8F1; color: #087F5B' : OFF,
        pick: () => this.setState({ lvMoreOpen: !this.state.lvMoreOpen }) }]);
    v.lvMoreOpen = s.lvMoreOpen;
    v.lvMore = LV_MORE.map((l) => ({ label: l, on: s.elv.includes(l), style: pill(s.elv.includes(l)), pick: () => togLv(l) }));
    v.openScan = () => this.setState({ sheet: 'scan', res: null, scanCount: 0, toast: null });
    v.openManual = () => this.setState({ sheet: 'manual', res: null, scanIsbn: '', mTitle: '', mPages: '', mLang: 'ko', mLevel: '', mErr: '', mExpand: false, mDate: TODAY, toast: null });
    v.etcLangs = [['all', '전체'], ['ko', '한글'], ['en', '영어']].map(([k, l]) => ({
      label: l + ' ' + s.extra.filter((x) => k === 'all' || this.book(x.id).lang === k).length,
      style: pill(s.etcLang === k), pick: () => this.setState({ etcLang: k, more: PAGE }) }));
    const multi = s.lang === 'ko' && (s.kosub === 'bw' && s.kobw === 'w' ? s.grades.length * s.plans.length > 1 : s.grades.length > 1);
    const all = this.scopeItems();
    const scoped = all.filter((it) => !weeklyScope || !s.week || it.w === s.week);
    const todo = scoped.filter((it) => !(s.reads[it.id] || []).length);
    // 읽은 책: 하위분류 상관없이 그 언어로 읽은 책을 모두 합쳐서 (기타는 기타 안에서만)
    const done = s.lang === 'etc'
      ? scoped.filter((it) => (s.reads[it.id] || []).length)
      : Object.keys(s.reads).filter((id) => s.reads[id].length && this.book(id) && this.book(id).lang === s.lang).map((id) => ({ id, tags: [] }));
    let groups = [];
    v.libPicks = []; v.libNote = '';
    v.callBtnShow = !!s.callBatch; v.callBtnLabel = s.callBatch || '';
    const byKey = (items, keyFn, titleFn, mk) => {
      const m = new Map();
      items.forEach((it) => { const k = keyFn(it); if (!m.has(k)) m.set(k, []); m.get(k).push(it); });
      return Array.from(m.entries()).map(([k, xs]) => ({ title: titleFn(k, xs), items: xs.map(mk) }));
    };
    const mkTodo = (it) => this.card(it, false, false, multi);
    if (s.ltab === 'done') {
      const lastOf = (it) => { const r = s.reads[it.id]; return r[r.length - 1]; };
      const sorted = done.slice().sort((x, y) => dnum(lastOf(y)) - dnum(lastOf(x)));
      groups = byKey(sorted, lastOf, (dt) => (dt === TODAY ? '오늘 · ' : '') + fmtD(dt), (it) => this.card(it, true, false, multi));
    } else if (s.view === 'lib') {
      // 고른 도서관에 있는 책만, 그 도서관 청구기호 순 (= 서가 순서). 청구기호를 모르는 책은 맨 뒤
      const cnt = [0, 1, 2, 3].map((li) => todo.filter((it) => nearLibs(this.book(it.id)).includes(li)).length);
      const li = cnt[s.libPick] ? s.libPick : Math.max(0, cnt.findIndex((n) => n > 0));
      v.libPicks = [0, 1, 2, 3].filter((x) => cnt[x]).map((x) => ({ label: LIBS4[x] + ' ' + cnt[x], style: pill(x === li), pick: () => this.setState({ libPick: x, more: PAGE }) }));
      const held = todo.filter((it) => nearLibs(this.book(it.id)).includes(li))
        .map((it) => { const b = this.book(it.id), cn = this.cnAt(b, li); return [it, cn ? shelfKey(cn) : null]; })
        .sort((x, y) => shelfCmp(x[1], y[1]));
      const none = todo.filter((it) => !nearLibs(this.book(it.id)).length).length;
      // 제목 줄 없이 바로 책 (몇 권인지는 도서관 버튼에 보임). 근처에 없는 책 수는 맨 아래에 작게
      groups = [{ title: '', items: held.map(([it]) => this.card(it, false, true, multi, li)) }];
      if (none) v.libNote = '근처 도서관에 없는 ' + none + '권은 ' + (v.isWeekly ? '주차별' : s.lang === 'en' && s.ensub !== 'best' ? '레벨별' : '단계별') + ' 보기에 있어요';
    } else if (v.isWeekly) {
      groups = Array.from({ length: wkMax }, (_, i) => i + 1).filter((w) => !s.week || w === s.week).map((w) => {
        const items = todo.filter((it) => it.w === w);
        return { title: w + '주차 · 남은 ' + items.length + '권', items: items.map(mkTodo) };
      });
    } else if (s.lang === 'ko') {
      const name = s.kosub === 'gj' ? '고전' : '베스트';
      const sorted = todo.slice().sort((x, y) => (x.g - y.g) || (x.ord - y.ord));
      groups = byKey(sorted, (it) => it.g + '|' + it.lv, (k, xs) => GRADES[+k.split('|')[0] - 1] + ' ' + name + ' · ' + k.split('|')[1] + '단계 · ' + xs.length + '권', mkTodo);
    } else if (s.lang === 'en') {
      const sorted = todo.slice().sort((x, y) => (lvIdx(x.lv) - lvIdx(y.lv)) || (x.ord - y.ord));
      groups = byKey(sorted, (it) => it.lv, (k, xs) => (s.ensub === 'best' ? ECN[s.ebest] + ' 베스트 ' + k + '단계' : ECN[s.ensub] + ' ' + k + ' · 리뷰 많은 순') + ' · ' + xs.length + '권', mkTodo);
    } else {
      groups = [{ title: '담아 둔 책 · ' + todo.length + '권 (최근 담은 순)', items: todo.slice().sort((x, y) => dnum(y.added) - dnum(x.added)).map(mkTodo) }];
    }
    groups = groups.filter((g) => g.items.length);
    // 많이 길면 나눠서 보여 주기
    let left = s.more, total = 0;
    groups.forEach((g) => { total += g.items.length; });
    v.groups = [];
    groups.forEach((g) => {
      if (left <= 0) return;
      v.groups.push({ title: g.title, items: g.items.slice(0, left) });
      left -= g.items.length;
    });
    v.showMore = total > s.more;
    v.moreLabel = '더 보기 (남은 ' + (total - s.more) + '권)';
    v.moreGo = () => this.setState({ more: this.state.more + PAGE });
    v.todoLabel = '읽을 책 ' + todo.length; v.doneLabel = '읽은 책 ' + done.length;
    v.todoStyle = s.ltab === 'todo' ? SEG_ON : SEG_OFF; v.doneStyle = s.ltab === 'done' ? SEG_ON : SEG_OFF;
    v.toTodo = () => this.setState({ ltab: 'todo', more: PAGE }); v.toDone = () => this.setState({ ltab: 'done', more: PAGE });
    v.showProg = !inDone && !(s.lang === 'en' && s.ensub !== 'best');
    const scopedDone = scoped.length - todo.length;
    v.progStyle = 'height: 100%; width: ' + (scoped.length ? Math.round((scopedDone / scoped.length) * 100) : 0) + '%; background: #0CA678';
    v.progText = scopedDone + ' / ' + scoped.length + '권 읽음';
    v.listNote = s.lang === 'etc' && s.ltab === 'todo' ? '영책·한책 분류에 없는 책을 모아 두는 곳이에요. 바코드로 기록하거나 찾기·직접 입력으로 넣은 책이 여기로 와요.' : '';
    v.showViewToggle = LIB_DATA && s.ltab === 'todo' && todo.length > 0;
    v.orderLabel = v.isWeekly ? '주차별' : s.lang === 'etc' ? '담은 순' : s.lang === 'en' && s.ensub !== 'best' ? '레벨별' : '단계별';
    v.orderStyle = pill(s.view === 'order'); v.libStyle = pill(s.view === 'lib');
    v.toOrder = () => this.setState({ view: 'order', more: PAGE }); v.toLib = () => this.setState({ view: 'lib', more: PAGE });
    v.isLibView = s.view === 'lib' && v.libPicks.length > 0; v.notLibView = !v.isLibView;
    v.emptyAll = groups.length === 0;
    v.emptyText = s.ltab === 'done' ? '아직 읽은 책이 없어요. 읽을 책에서 네모를 누르거나 바코드로 기록하면 이쪽으로 옮겨져요.'
      : s.lang === 'etc' ? '담아 둔 책이 없어요.' : s.elv.length ? '고른 레벨에 해당하는 책이 없어요. 레벨 버튼을 바꿔 보세요.' : '이 목록의 책을 모두 읽었어요!';

    // ---- 책 리스트 위 네 칸: 목록 · 찾기 · 빌릴 책 · 빌린 책
    const loans = s.loans || {};
    const lids = Object.keys(loans).filter((id) => this.book(id));
    const wantIds = lids.filter((id) => loans[id].st !== 'out'), outIds = lids.filter((id) => loans[id].st === 'out');
    const dueSoon = outIds.filter((id) => this.dday(loans[id].due) <= 2);
    const pickSoon = wantIds.filter((id) => loans[id].st === 'arr' && loans[id].pick && this.dday(loans[id].pick) <= 1);
    v.listDot = dueSoon.length + pickSoon.length > 0;
    v.modes = [['list', '목록', false], ['find', '찾기', false], ['want', '빌릴 책' + (wantIds.length ? ' ' + wantIds.length : ''), pickSoon.length > 0],
      ['out', '빌린 책' + (outIds.length ? ' ' + outIds.length : ''), dueSoon.length > 0]].map(([k, lb, dot]) => ({
      label: lb, dot, on: s.lmode === k, style: s.lmode === k ? 'background: #FFFFFF; color: #087F5B; box-shadow: 0 1px 3px rgba(0,0,0,.12)' : 'background: transparent; color: #8B95A1',
      pick: () => this.setState({ lmode: k, more: PAGE, toast: null }) }));
    v.isListMode = s.lmode === 'list'; v.isFind = s.lmode === 'find'; v.isWant = s.lmode === 'want'; v.isOut = s.lmode === 'out';
    // 목록: 분류·레벨은 '거르기' 한 버튼으로 (자세히 고르는 건 아래에서 올라오는 창)
    v.showFilt = s.lang !== 'etc' && !inDone;
    v.filtLabel = s.lang === 'en'
      ? (s.ensub === 'best' ? ECN[s.ebest] + ' 베스트' : ECN[s.ensub]) + ' · ' + (s.elv.length ? s.elv.join('·') : '모든 레벨')
      : (s.kosub === 'gj' ? '고전' : s.kobw === 'w' ? '위클리' : '베스트') + ' · ' + s.grades.join('·');
    v.filtOpen = s.sheet === 'filt';
    v.filtGo = () => this.setState({ sheet: 'filt', toast: null });
    v.filtDone = () => this.setState({ sheet: null });
    v.filtIsEn = s.lang === 'en'; v.filtIsKo = s.lang === 'ko';
    // 찾기
    v.fq = s.fq;
    v.onFq = (e) => this.setState({ fq: e.target.value, more: PAGE });
    v.fLangs = [['all', '전체'], ['en', '영어'], ['ko', '한글']].map(([k, lb]) => ({ label: lb, style: pill(s.fLang === k), pick: () => this.setState({ fLang: k, more: PAGE }) }));
    v.fToggles = [['fNear', '근처 도서관'], ['fUnread', '안 읽은 책']].map(([k, lb]) => ({ label: lb, style: pill(!!s[k]), pick: () => this.setState({ [k]: !this.state[k], more: PAGE }) }));
    let fTotal = 0, fres = [];
    const fq = v.isList && v.isFind ? normT(s.fq || '') : '';
    if (fq) {
      let hits = ALL.concat(Object.values(s.manual).filter((b) => !b.ghost))
        .filter((b) => (b.n || (b.n = normT(b.t))).includes(fq) || (b.a && (b.na || (b.na = normT(b.a))).includes(fq)));
      if (s.fLang !== 'all') hits = hits.filter((b) => b.lang === s.fLang);
      if (s.fNear) hits = hits.filter((b) => nearLibs(b).length);
      if (s.fUnread) hits = hits.filter((b) => !(s.reads[b.id] || []).length);
      hits.sort((x, y) => (x.n.startsWith(fq) ? 0 : 1) - (y.n.startsWith(fq) ? 0 : 1) || (y.rev || 0) - (x.rev || 0));
      fTotal = hits.length; fres = hits.slice(0, s.more);
    }
    v.fItems = fres.map((b) => this.findRow(b));
    v.fCount = fq ? (fTotal ? '찾은 책 ' + fTotal.toLocaleString('ko-KR') + '권 · 여러 권 골라 빌릴 책에 담을 수 있어요' : '찾는 책이 없어요 · 다른 낱말로 찾아 보세요') : '제목이나 작가를 몇 글자 쳐 보세요';
    v.fMore = fTotal > s.more; v.fMoreLabel = '더 보기 (남은 ' + (fTotal - s.more) + '권)';
    const fSelN = Object.keys(s.fSel || {}).length;
    v.fBar = v.isList && v.isFind && fSelN > 0;
    v.fBarText = fSelN + '권 골랐어요';
    v.fAdd = () => this.loanAdd(Object.keys(this.state.fSel));
    v.fUnsel = () => this.setState({ fSel: {} });
    v.fManual = v.openManual;
    // 빌릴 책: 도서관별 (청구기호 = 서가 순서), 근처에 없는 책은 상호대차
    const wb = wantIds.map((id) => this.book(id));
    const cnCmp = (li) => (x, y) => shelfCmp(this.cnAt(x, li) ? shelfKey(this.cnAt(x, li)) : null, this.cnAt(y, li) ? shelfKey(this.cnAt(y, li)) : null);
    v.wLibs = [['all', '전체 ' + wb.length]].concat([0, 1, 2, 3].map((i) => [String(i), LIBS4[i] + ' ' + wb.filter((b) => nearLibs(b).includes(i) && (loans[b.id].st === 'want')).length]))
      .filter(([k, lb]) => k === 'all' || !/ 0$/.test(lb))
      .map(([k, lb]) => ({ label: lb, style: pill(s.wLib === k), pick: () => this.setState({ wLib: k, wSel: {} }) }));
    const illB = wb.filter((b) => !nearLibs(b).length || loans[b.id].st !== 'want');
    const okB = wb.filter((b) => nearLibs(b).length && loans[b.id].st === 'want');
    let wg = [];
    if (s.wLib === 'all') {
      wg = [0, 1, 2, 3].map((i) => {
        const xs = okB.filter((b) => nearLibs(b)[0] === i).sort(cnCmp(i));
        return { title: (i === 3 ? '예비 · ' : '') + (i < 3 ? LIBN[i] : '월계어린이') + '도서관 · ' + xs.length + '권', items: xs.map((b) => this.wantRow(b, i)) };
      });
    } else {
      const i = +s.wLib, xs = okB.filter((b) => nearLibs(b).includes(i)).sort(cnCmp(i));
      wg = [{ title: (i < 3 ? LIBN[i] : '월계어린이') + '도서관 · 청구기호 순 · ' + xs.length + '권', items: xs.map((b) => this.wantRow(b, i)) }];
    }
    wg.push({ title: '상호대차 · 근처에 없는 책 · ' + illB.length + '권', items: illB.map((b) => this.wantRow(b, null)) });
    v.wGroups = wg.filter((g) => g.items.length);
    v.wEmpty = !wb.length;
    const wSelN = Object.keys(s.wSel || {}).filter((id) => loans[id] && loans[id].st !== 'out').length;
    v.wBar = v.isList && v.isWant && wSelN > 0;
    v.wBarText = '찾은 ' + wSelN + '권';
    v.wBorrowLabel = '빌렸어요 · ' + fmtD(addDays(TODAY, s.loanDays || 14)).replace(/^\d+년 /, '') + ' 반납';
    v.wBorrow = () => this.borrow(Object.keys(this.state.wSel).filter((id) => (this.state.loans[id] || {}).st !== 'out'));
    v.toFind = () => this.setState({ lmode: 'find', more: PAGE });
    // 빌린 책: 반납일별
    const ob = outIds.map((id) => this.book(id)).sort((x, y) => dnum(loans[x.id].due) - dnum(loans[y.id].due));
    const og = new Map();
    ob.forEach((b) => { const d = loans[b.id].due; if (!og.has(d)) og.set(d, []); og.get(d).push(b); });
    v.oGroups = Array.from(og.entries()).map(([d, xs]) => {
      const n = this.dday(d);
      return { title: fmtD(d) + ' 반납 · ' + xs.length + '권', dday: this.ddayText(n), ddStyle: n <= 2 ? 'color: #FFFFFF; background: #F04452' : 'color: #087F5B; background: #E6F8F1', items: xs.map((b) => this.outRow(b)) };
    });
    v.oEmpty = !ob.length;
    v.loanDaysText = (s.loanDays || 14) + '일';

    // ---- 기록 고치기 창
    v.edOpen = s.sheet === 'edit' && !!s.ed;
    if (v.edOpen) {
      const ed = s.ed, isT = ed.kind === 'time', isP = ed.kind === 'part';
      v.edSub = isT ? ed.name + ' 시간 기록' : isP ? '‘' + ed.name + '’ 읽은 쪽수' : '‘' + ed.name + '’ 다 읽음';
      const DC = this.dateChips(ed.date, (d) => this.setEd({ date: d }));
      v.edDays = DC.days; v.edCalStyle = DC.calStyle; v.edCalLabel = DC.calLabel; v.edCalOpen = DC.calOpen;
      v.edDateIso = DC.iso; v.edDateMax = DC.max; v.edDateChange = DC.change;
      v.edDateLabel = isT ? '언제 한 기록인가요?' : isP ? '언제 읽었나요?' : '언제 다 읽었나요?';
      v.edNumLabel = isT ? '몇 분?' : isP ? '몇 쪽 읽었나요?' : ed.partId && !ed.whole ? '이날 읽은 쪽수' : '책 쪽수';
      v.edUnit = isT ? '분' : '쪽';
      v.edN = ed.n;
      const step = isT ? 5 : 1, cur = parseInt(ed.n, 10) || 0;
      v.edMinus = () => this.setEd({ n: String(Math.max(isT ? 5 : 1, cur - step)) });
      v.edPlus = () => this.setEd({ n: String(cur + step) });
      v.edMinusLabel = isT ? '5분 빼기' : '1쪽 빼기'; v.edPlusLabel = isT ? '5분 더하기' : '1쪽 더하기';
      v.edInput = (e) => this.setEd({ n: String(e.target.value || '').replace(/[^0-9]/g, '') });
      v.edNote = ed.kind !== 'done' || (ed.partId && !ed.whole) ? '' : (ed.split ? '나눠 읽은 쪽수는 그 줄에서 고쳐요 · ' : '') + '책 쪽수를 바꾸면 이 책을 읽은 다른 기록에도 같이 바뀌어요';
      v.edErr = ed.err || '';
      v.edSave = () => this.saveEdit();
      v.edClose = () => this.closeEdit();
    }
    // ---- 읽은 날짜 고치기
    v.datesOpen = s.sheet === 'dates' && !!s.dateId;
    v.dRows = []; v.dTitle = '';
    if (v.datesOpen) {
      const b = this.book(s.dateId), rs = s.reads[s.dateId] || [];
      v.dTitle = '‘' + b.t + '’ 읽은 날짜';
      v.dRows = rs.map((dt, i) => ({
        nth: (i + 1) + '번째', iso: toIso(dt), max: toIso(TODAY), inputId: 'read-date-' + i,
        change: (e) => this.changeDate(s.dateId, i, e.target.value),
        del: () => this.delRead(s.dateId, i), delLabel: (i + 1) + '번째 읽은 기록 지우기',
      }));
    }
    v.dDone = () => this.closeDates();

    // ---- 설정
    v.isSettings = s.tab === 'settings';
    const toggle = (field, val, label) => {
      const cur = this.state[field];
      if (cur.includes(val) && cur.length === 1) { this.setState({ toast: { info: true, text: label + '은 하나 이상 골라야 해요' } }); return; }
      const next = cur.includes(val) ? cur.filter((x) => x !== val) : cur.concat([val]);
      const order = field === 'grades' ? GRADES : [1, 2, 3];
      this.setState({ [field]: order.filter((x) => next.includes(x)), toast: null });
    };
    v.grades = GRADES.map((g) => ({ label: g, on: s.grades.includes(g), style: pill(s.grades.includes(g)), pick: () => toggle('grades', g, '학년') }));
    v.plans = [1, 2, 3].map((p) => ({ label: '플랜 ' + p, on: s.plans.includes(p), style: pill(s.plans.includes(p)), pick: () => toggle('plans', p, '플랜') }));
    const gi = s.grades.map((g) => GRADES.indexOf(g) + 1);
    const nW = new Set(DATA.KW.filter((k) => k[3] === s.month && gi.includes(k[1]) && s.plans.includes(k[2])).map((k) => k[0])).size;
    const nB = new Set(DATA.KB.filter((k) => gi.includes(k[1])).map((k) => k[0])).size;
    const nG = new Set(DATA.KG.filter((k) => gi.includes(k[1])).map((k) => k[0])).size;
    v.scopeSummary = '한책에 위클리 ' + s.month + '월 ' + nW + '권 · 베스트 ' + nB + '권 · 고전 ' + nG + '권이 나와요. 위클리·베스트·고전 모두 같은 학년을 따라요. 겹치는 책은 한 번만 나오고 어디 소속인지 꼬리표가 붙어요.';
    const setGoal = (k, val) => this.setState({ goals: Object.assign({}, s.goals, { [k]: Math.max(0, val) }) });
    const setDays = (n) => this.setState({ loanDays: Math.min(60, Math.max(1, n)) });
    v.loanDown = () => setDays((s.loanDays || 14) - 1); v.loanUp = () => setDays((s.loanDays || 14) + 1);
    v.goalEdit = ACTS.map((a) => ({
      name: a.name, color: a.color, value: fmt(s.goals[a.key]),
      down: () => setGoal(a.key, s.goals[a.key] - 5), up: () => setGoal(a.key, s.goals[a.key] + 5),
      downLabel: a.name + ' 목표 5분 줄이기', upLabel: a.name + ' 목표 5분 늘리기',
    }));

    // ---- 쪽수 묻기 (책 리스트 체크)
    const askB = s.sheet === 'ask' && s.askId ? this.book(s.askId) : null;
    v.askOpen = !!askB;
    v.askTitle = askB ? '‘' + askB.t + '’ 쪽수 정보가 없어요' : '';
    v.askOptions = [24, 32, 48, 64, 120].map((n) => ({ label: n + '쪽', pick: () => this.markRead(askB.id, { pg: n, whole: true }) }));
    v.askSkip = () => askB && this.markRead(askB.id, { skipAsk: true, whole: true });
    v.askCustomOpen = s.pgCustom === 'ask';
    v.askCustomStyle = v.askCustomOpen ? 'border: 1.5px solid #0CA678; background: #E6F8F1; color: #087F5B' : 'border: none; background: #F2F4F6; color: #191F28';
    v.askCustomToggle = () => this.setState({ pgCustom: this.state.pgCustom === 'ask' ? '' : 'ask', pgCustomN: '', pgErr: '' });
    v.askCustomN = s.pgCustomN;
    v.askCustomInput = (e) => this.setState({ pgCustomN: String(e.target.value || '').replace(/[^0-9]/g, '').slice(0, 4), pgErr: '' });
    v.askCustomErr = s.pgCustom === 'ask' ? s.pgErr || '' : '';
    v.askCustomLabel = (+s.pgCustomN > 0 ? s.pgCustomN + '쪽으로' : '이 쪽수로') + ' 기록';
    v.askCustomGo = () => { const n = parseInt(this.state.pgCustomN, 10); if (!(n > 0) || !askB) { this.setState({ pgErr: '쪽수를 넣어 주세요' }); return; } this.setState({ pgCustom: '', pgCustomN: '' }); this.markRead(askB.id, { pg: n, whole: true }); };

    // ---- 시리즈 한 줄 → 어느 권인지 고르기
    const volS = s.sheet === 'vol' && s.volId ? this.book(s.volId) : null;
    v.volOpen = !!volS;
    if (volS) {
      v.volTitle = '「' + volS.t + '」 중 어느 권인가요?';
      v.volQ = s.volQ;
      v.volInput = (e) => this.setState({ volQ: e.target.value });
      v.volGo = () => this.recordVol(this.state.volQ);
      const q = normT(s.volQ), all = this.volTitles(volS.id);
      const list = q ? all.filter((x) => normT(x.t).includes(q)) : all;
      v.volList = list.slice(0, 40).map((x) => ({ label: x.t, sub: x.n ? '읽음 ' + x.n + '번' + (x.last ? ' · 마지막 ' + fmtD(x.last) : '') : '', pick: () => this.recordVol(x.t) }));
      v.volHasList = v.volList.length > 0;
      v.volListNote = all.length ? '아는 권 ' + all.length + '권' + (q ? ' 중 ' + list.length + '권' : '') + ' · 누르면 바로 기록' : '';
      v.volWhole = () => this.volWhole();
      v.volClose = () => this.setState({ sheet: this.state.volPrev, volId: null, volQ: '' });
    }

    // ---- 바코드 찍기
    v.scanOpen = s.sheet === 'scan';
    v.scanCountText = s.scanCount ? '이번에 ' + s.scanCount + '권 기록' : '';
    v.videoRef = this.videoRef;
    v.scanStatus = s.scanMsg || '카메라 켜는 중…';
    v.scanTap = (e) => this.props.api.camTap(e);
    v.closeScan = () => this.closeScan();
    v.scanToastShow = v.scanOpen && !s.res && !!s.toast && !!s.toast.snap;
    // ---- 읽은 쪽수 넣기 (날짜 · 몇 쪽)
    v.pgOpen = s.sheet === 'pg' && !!s.pgSrc;
    if (v.pgOpen) {
      const T = this.pgTarget(), b = T.b, total = T.total, cu = T.id ? PI.cur[T.id] : null, sum = cu ? cu.sum : 0;
      const md = (iso) => (+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10));
      const left = total ? Math.max(0, total - sum) : 0;
      const n0 = parseInt(String(s.pgN).replace(/[^0-9]/g, ''), 10) || 0, nn = left ? Math.min(n0, left) : n0;
      const kind = b.lang === 'en' ? '영책 ' : '한책 ';
      const setN = (x) => this.setState({ pgN: String(Math.max(1, left ? Math.min(left, x) : x)), pgErr: '' });
      v.pgTitle = b.t;
      v.pgSub = [b.lang === 'en' ? '영책' : '한책', b.lv, total ? total + '쪽' : '쪽수 정보 없음'].filter(Boolean).join(' · ');
      const nRead = T.id ? (s.reads[T.id] || []).length : 0;
      v.pgHead = cu ? '읽는 중 · ' + fmtD(cu.from) + '부터' : nRead ? nRead + '번 읽은 책 · 새로 읽기' : '처음 읽기';
      v.pgNum = (sum ? sum + ' → ' : '') + (sum + nn) + (total ? ' / ' + total : '') + '쪽';
      v.pgHasBar = !!total;
      v.pgBarDone = total ? 'height: 100%; width: ' + Math.min(100, (sum / total) * 100).toFixed(1) + '%; background: #0CA678' : '';
      v.pgBarAdd = total ? 'height: 100%; width: ' + Math.min(100 - Math.min(100, (sum / total) * 100), (nn / total) * 100).toFixed(1) + '%; background: #63E6BE' : '';
      const dc = this.dateChips(s.pgDate, (d) => this.setState({ pgDate: d, pgErr: '' }));
      v.pgDays = dc.days; v.pgCalStyle = dc.calStyle; v.pgCalLabel = dc.calLabel; v.pgCalOpen = dc.calOpen;
      v.pgDateIso = dc.iso; v.pgDateMax = dc.max; v.pgDateChange = dc.change;
      v.pgN = String(s.pgN);
      v.pgInput = (e) => this.setState({ pgN: String(e.target.value || '').replace(/[^0-9]/g, '').slice(0, 4), pgErr: '' });
      v.pgMinus = () => setN(nn - 1);
      v.pgPlus = () => setN(nn + 1);
      const done = !!total && nn > 0 && sum + nn >= total;
      v.pgSaveLabel = !nn ? '읽은 쪽수를 넣어 주세요' : md(s.pgDate) + (done ? ' 다 읽음 기록 · ' + nn + '쪽' : ' ' + kind + nn + '쪽 기록');
      v.pgSave = () => this.savePages();
      v.pgDone = () => this.savePages({ done: true });
      // 쪽수 정보 없는 책 (12/10): 큰 버튼 = [다 읽음] · 작은 버튼 = [N쪽만 기록 (아직 읽는 중)]
      //  — 예전엔 큰 버튼이 쪽수만 넣어서, 다 읽은 책이 '읽는 중'에 남았음 (밥 한 그릇 뚝딱!)
      if (total) { v.pgMainLabel = v.pgSaveLabel; v.pgMain = v.pgSave; v.pgHasAlt = false; v.pgAltLabel = ''; v.pgAlt = v.pgSave; }
      else {
        v.pgMainLabel = md(s.pgDate) + ' 다 읽음 · ' + (nn ? (sum ? nn + '쪽 더 (모두 ' + (sum + nn) + '쪽)' : nn + '쪽') : sum ? '지금까지 ' + sum + '쪽' : '쪽수 없이');
        v.pgMain = v.pgDone;
        v.pgHasAlt = nn > 0;
        v.pgAltLabel = nn + '쪽만 기록 · 아직 읽는 중';
        v.pgAlt = v.pgSave;
      }
      v.pgClose = () => this.closePages();
      v.pgErr = s.pgErr || '';
      v.pgNote = total ? '' : '쪽수 정보가 없는 책 · 다 읽음으로 넣으면 이 쪽수를 기억해요';
      v.pgCanStop = !!cu;
      v.pgStop = () => this.stopReading(T.id);
    }
    const r = s.res;
    v.resOpen = !!r && (s.sheet === 'scan' || s.sheet === 'result');
    v.resClose = () => this.closeRes();
    v.rRelink = false; v.rHow = ''; v.rHowStyle = ''; v.rChips = []; v.rHasChips = false; v.rChipNote = ''; v.rCalls = []; v.rHasCalls = false; v.rCallMsg = ''; v.rShowLang = false; v.rShowPages = false; v.rPageOpts = []; v.rLangs = []; v.rX = ''; v.rBadge = ''; v.rLvNote = ''; v.rLvOpen = false; v.rLvOpts = [];
    if (v.resOpen) {
      const rb = this.resBook();
      const isNew = r.origId === 'N1';
      const lists = isNew || rb.manual ? [] : this.where(rb.id);
      const exId = this.findExtraId(rb.t, isNew ? null : rb.id);
      const rs = s.reads[exId || rb.id] || [];
      const pg = this.pages(rb);
      // [✕ 닫기] (12/12): 바코드로 연 창은 닫으면 카메라로 돌아감 · 폰 뒤로가기·바깥 누르기도 같음
      //  '바코드로 찾은 책'·'뒤로가기·바깥 누르기로도 닫혀요' 안내는 12/12 요청으로 뺌
      v.rCloseText = '닫기';
      v.rCloseLabel = r.via === 'scan' ? '책 정보 닫고 다시 찍기' : '책 정보 닫기';
      v.rTitle = rb.t;
      v.rSub = [rb.a, rb.lv, pg ? pg + '쪽' : '쪽수 정보 없음', rb.star ? '★' + rb.star : '', rb.rev ? '리뷰 ' + rb.rev : ''].filter(Boolean).join(' · ');
      v.rX = rb.x ? (rb.lang === 'en' ? '한글판: ' : '원서: ') + rb.x : '';
      // 시리즈의 한 권: 레벨이 시리즈 기준이면 알려 주고 [레벨 고치기] (잠수네 앱은 권마다 레벨을 따로 매김)
      const VL = this.volLevel(rb);
      v.rLvNote = !VL ? '' : VL.fixed ? '레벨 ' + rb.lv + ' = 우리 집이 고친 이 권 레벨 (시리즈 전체는 ' + VL.ser.lv + ')'
        : '레벨 ' + (rb.lv || VL.ser.lv) + (rb.pg && rb.pg === VL.ser.pg && !(s.pgFix || {})[rb.id] ? ' · ' + rb.pg + '쪽' : '') + ' = 「' + VL.ser.t + '」 전체 기준 · 잠수네 앱의 이 권과 다를 수 있어요'
          + (VL.mix ? ' (우리 집 기록에선 이 시리즈 권들이 ' + VL.mix.join('·') + ')' : '');
      v.rLvWarn = !!VL && !VL.fixed;
      v.rLvNoteStyle = 'font-size: 12px; line-height: 1.4; flex: 1 1 200px; color: ' + (v.rLvWarn ? '#D9480F' : '#8B95A1');
      v.rLvOpen = !!VL && !!s.lvOpen;
      v.rLvToggle = () => this.setState({ lvOpen: !this.state.lvOpen });
      const LVP = rb.lang === 'en' ? 'J' : 'JK', cur = String(rb.lv || '').toUpperCase();
      v.rLvOpts = [1, 2, 3, 4, 5, 6, 7].map((n) => LVP + n).map((l) => ({ label: l,
        style: cur === l ? 'border: none; background: #0CA678; color: #FFFFFF' : 'border: 1.5px solid #D1D6DB; background: #FFFFFF; color: #191F28',
        pick: () => this.setResLevel(l) }));
      if (lists.length) { v.rBadge = lists.slice(0, 2).join(' / ') + (lists.length > 2 ? ' 외 ' + (lists.length - 2) + '곳' : '') + '에 있어요'; v.rBadgeStyle = BADGE.list; }
      else if (exId) { v.rBadge = '기타에 담겨 있어요'; v.rBadgeStyle = BADGE.jam; }
      else if (rb.link && BK[rb.link]) { v.rBadge = '잠수네 「' + BK[rb.link].t + '」 중 한 권' + (isNew ? ' · 도서관 장서에서 찾은 책' : ''); v.rBadgeStyle = BADGE.list; }
      else if (isNew || rb.manual) { v.rBadge = '잠수네 자료에 없는 책' + (isNew ? ' · 바코드(ISBN)로 찾은 제목·쪽수' : '') + ' · 기록하면 기타로 들어가요'; v.rBadgeStyle = BADGE.none; }
      else { v.rBadge = '잠수네 책 · 분류 목록 밖 · 기록하면 기타로 들어가요'; v.rBadgeStyle = BADGE.jam; }
      const today = rs.filter((x) => x === TODAY).length;
      v.rHist = rs.length ? rs.length + '번 읽음 · 마지막 ' + fmtD(rs[rs.length - 1]) + (today ? ' (오늘 ' + today + '번 기록함)' : '') : '아직 안 읽은 책';
      v.rHistColor = rs.length ? '#087F5B' : '#8B95A1';
      v.rChips = isNew ? [] : libChips(rb, this.isHome(rb.id)).filter((c) => !c.text.startsWith('한글판') && !c.text.startsWith('원서'));
      v.rHasChips = v.rChips.length > 0;
      const cc = BK[rb.id] ? s.calls[rb.id] : null;
      v.rCalls = cc ? Object.keys(cc.r || {}).map((li) => callLine(+li, cc.r[li])) : [];
      v.rHasCalls = v.rCalls.length > 0;
      v.rCallMsg = !cc ? '' : cc.busy ? '청구기호·대출 상태 확인 중…' : cc.err === 'old' ? '청구기호: 구글 시트 코드가 아직 예전 판이에요 (새 코드 붙여 넣고 배포 관리 → 새 버전)'
        : cc.err === 'gbkey' ? '강북 청구기호: 공공데이터포털 인증키가 강북 쪽에 아직 등록되지 않았대요 (활용신청 상태 확인 필요)'
        : cc.err === 'gbquota' ? '강북 청구기호: 오늘 조회 한도를 다 써서 내일 다시 보여 줘요'
        : cc.err === 'gb' ? '강북 청구기호: 강북 쪽 서버 오류' : cc.err ? '청구기호를 불러오지 못했어요 (인터넷 확인)' : '';
      // 청구기호 상자에 나온 도서관은 칩에서 빼서 두 번 안 보이게
      if (v.rHasCalls) { const shown = Object.keys(cc.r).map(Number); v.rChips = v.rChips.filter((c) => c.lib == null || !shown.includes(c.lib)); v.rHasChips = true; }
      v.rChipNote = v.rChips.some((c) => /\d{3}/.test(c.text)) ? '칩 숫자 = 그 도서관 분류번호(서가 번호)' + (v.rHasCalls ? '' : ' · 그 서가에서 저자 이름으로 찾아요') : '';
      v.rShowLang = isNew && !rb.link;
      const lang = r.lang || 'ko';
      v.rLangs = [['ko', '한책'], ['en', '영책']].map(([k, l]) => ({ label: l, on: lang === k, style: pill(lang === k),
        pick: () => this.setState({ res: Object.assign({}, this.state.res, { lang: k }) }) }));
      v.rShowPages = r.status === 'askPages';
      v.rPageOpts = [24, 32, 48, 64, 120].map((n) => ({ label: n + '쪽', pick: () => this.recordRes({ pg: n }) }));
      // [직접 입력] → 쪽수 칸 (이 책은 계속 그 쪽수로)
      v.rCustomOpen = s.pgCustom === 'res';
      v.rCustomStyle = v.rCustomOpen ? 'border: 1.5px solid #0CA678; background: #E6F8F1; color: #087F5B' : 'border: 1.5px solid #0CA678; background: #FFFFFF; color: #087F5B';
      v.rCustomToggle = () => this.setState({ pgCustom: this.state.pgCustom === 'res' ? '' : 'res', pgCustomN: '', pgErr: '' });
      v.rCustomN = s.pgCustomN;
      v.rCustomInput = (e) => this.setState({ pgCustomN: String(e.target.value || '').replace(/[^0-9]/g, '').slice(0, 4), pgErr: '' });
      v.rCustomErr = s.pgCustom === 'res' ? s.pgErr || '' : '';
      v.rCustomLabel = (+s.pgCustomN > 0 ? s.pgCustomN + '쪽으로' : '이 쪽수로') + ' 기록';
      v.rCustomGo = () => { const n = parseInt(this.state.pgCustomN, 10); if (!(n > 0)) { this.setState({ pgErr: '쪽수를 넣어 주세요' }); return; } this.setState({ pgCustom: '', pgCustomN: '' }); this.recordRes({ pg: n }); };
      v.rSkipPages = () => this.recordRes({ pg: 0 });
      v.rShowBtn = r.status !== 'askPages';
      // 찍기만 해서는 아무것도 기록 안 됨 · [읽은 쪽수 기록] 누르면 날짜·쪽수 넣기 · [오늘 다 읽음]은 한 번에
      const tid = exId || (isNew ? '' : rb.id), cu = tid ? PI.cur[tid] : null;
      if (cu && !rs.length) v.rHist = '';                   // 읽는 중이면 '아직 안 읽은 책' 대신 아래 진행 막대
      v.rHasProg = !!cu;
      v.rProgHead = cu ? '읽는 중 · ' + fmtD(cu.from) + '부터' : '';
      v.rProgNum = cu ? this.progText(cu) : '';
      v.rProgHasBar = !!(cu && cu.total);
      v.rProgBar = cu && cu.total ? 'height: 100%; width: ' + Math.min(100, Math.round((cu.sum / cu.total) * 100)) + '%; background: #0CA678; border-radius: 3px' : '';
      v.rPgLabel = cu ? '이어서 읽은 쪽수 기록' : '읽은 쪽수 기록';
      v.rPgGo = () => this.openPages({ res: true });
      const left = cu && cu.total ? Math.max(0, cu.total - cu.sum) : 0;
      v.rBtnLabel = cu ? '오늘 다 읽음' + (left ? ' · 남은 ' + left + '쪽' : '')
        : (rs.length ? '오늘 또 읽음' : '오늘 다 읽음') + (pg ? ' · ' + pg + '쪽' : '');
      if (!isNew && isSeries(rb) && !rb.manual) v.rBtnLabel = '다 읽은 권 골라서 기록';
      v.rBtn = () => this.recordRes();
      // 빌릴 책에 담기 (도서관에서 빌릴 때) — 이미 담겼으면 어디 있는지
      const ln = !isNew ? (s.loans || {})[rb.id] : null;
      v.rLoanShow = false;                                   // 찍은 책 화면에선 빌릴 책 담기 안 보임 (책 리스트에서)
      v.rLoanLabel = !ln ? '빌릴 책에 담기' : ln.st === 'out' ? '빌린 책 · ' + fmtD(ln.due) + ' 반납 ›' : '빌릴 책에 있어요 ›';
      v.rLoanStyle = ln ? 'border: none; background: #E6F8F1; color: #087F5B' : 'border: 1.5px solid #0CA678; background: #FFFFFF; color: #087F5B';
      v.rLoanGo = () => (ln ? this.setState({ tab: 'list', lmode: ln.st === 'out' ? 'out' : 'want', sheet: null, res: null, more: PAGE }) : this.loanAdd([rb.id]));
      v.rRelink = r.via === 'scan' && !!r.isbn;
      v.rHow = { mine: '우리 집이 이 바코드로 고른 책이에요', index: '', 'index?': '도서관 장서에서 제목이 비슷한 책이에요 · 맞는지 확인해 주세요',
        title: '바코드의 책 정보(제목·저자)로 찾았어요', 'title?': '바코드의 책 정보 중 제목으로만 찾았어요 · 맞는지 꼭 확인해 주세요',
        picked: '이 바코드를 기억했어요 · 다음부터는 찍으면 바로 이 책이 떠요', multi: '여러 책이 함께 쓰는 바코드라 목록에서 고른 책이에요' }[r.how] || '';
      if (r.ocr) v.rHow = 'ISBN 숫자 글자(' + r.isbn + ')를 읽어 찾았어요' + (r.ocr === 'ocr?' ? ' · 한 번만 읽힌 번호라 책이 맞는지 꼭 확인해 주세요' : ' · 책이 맞는지 확인해 주세요') + (v.rHow ? ' · ' + v.rHow : '');
      v.rHowWarn = /\?$/.test(r.how || '') || r.ocr === 'ocr?';
      v.rHowStyle = 'font-size: 12px; line-height: 1.4; color: ' + (v.rHowWarn ? '#D9480F' : '#8B95A1');
      v.rRelinkGo = () => {
        const st = this.state, m = Object.assign({}, st.isbnMap); delete m[r.isbn];
        const mu = multiOf(r.isbn);                       // 여러 권 바코드면 후보 목록도 다시
        this.setState({ isbnMap: m, res: null, sheet: 'manual', scanIsbn: r.isbn, mTitle: '', mErr: '', mExpand: false, mCands: mu ? { isbn: r.isbn, ids: mu.ids, kind: mu.kind } : st.mCands });
      };
    }

    // ---- 찾기 · 직접 입력
    v.manualOpen = s.sheet === 'manual';
    v.mTitle = s.mTitle; v.mPages = s.mPages; v.mErr = s.mErr;
    v.onTitle = (e) => this.setState({ mTitle: e.target.value, mErr: '', mExpand: false });
    // ISBN 번호를 직접 쳐도 찾기 (바코드가 가려졌거나 안 찍힐 때)
    const dig = (s.mTitle || '').replace(/[\s-]/g, '');
    let typed = '';
    if (/^97[89]\d{10}$/.test(dig) && isbnOk(dig)) typed = dig;
    else if (/^\d{9}[\dXx]$/.test(dig)) {
      const core = '978' + dig.slice(0, 9); let sm = 0;
      for (let i = 0; i < 12; i++) sm += (+core[i]) * (i % 2 ? 3 : 1);
      typed = core + ((10 - sm % 10) % 10);
    }
    v.mTypedIsbn = typed;
    v.mTypedGo = () => {
      if (!typed) return;
      const alt = isProdCode(this.state.scanIsbn) ? this.state.scanIsbn : '';
      this.setState({ sheet: 'scan', mTitle: '', res: null, scanIsbn: '' });
      setTimeout(() => this.onScan(typed, { alt }), 30);
    };
    v.onPages = (e) => this.setState({ mPages: e.target.value.replace(/[^0-9]/g, '') });
    const norm = normT;
    const q = norm(s.mTitle);
    let sugs = [];
    if (q && !s.mExpand) {
      sugs = ALL.concat(Object.values(s.manual)).filter((b) => (b.n || (b.n = normT(b.t))).includes(q))
        .sort((x, y) => (norm(x.t).startsWith(q) ? 0 : 1) - (norm(y.t).startsWith(q) ? 0 : 1) || (y.rev || 0) - (x.rev || 0)).slice(0, 5);
    }
    v.mSugs = sugs.map((b) => {
      const n = (s.reads[b.id] || []).length;
      return { label: b.t, sub: [b.lang === 'en' ? '영책' : '한책', b.lv, b.pg ? b.pg + '쪽' : '', b.star ? '★' + b.star : '', n ? n + '번 읽음' : ''].filter(Boolean).join(' · '),
        pick: () => {
          const st = this.state, isbn = st.scanIsbn;
          if (!isbn) { this.openRes(b.id, 'search'); return; }
          // 고르는 순간 이 바코드를 기억 (기록하지 않고 닫아도, 가족 폰에도) — 전집 공통 번호는 빼고
          const mu = multiOf(isbn);
          const m = mu && mu.kind === 'set' ? null : this.rememberIsbn(st, isbn, b.id);
          if (m) this.setState({ isbnMap: m });
          this.openRes(b.id, 'scan', null, isbn, 'picked');
        } };
    });
    const mc = s.mCands && s.mCands.isbn === s.scanIsbn ? s.mCands.ids.map((id) => BK[id]).filter(Boolean) : [];
    const mcSet = s.mCands && s.mCands.kind === 'set';
    const mcSer = s.mCands && s.mCands.kind === 'ser';       // 바코드 책 = 이 지은이의 시리즈 중 한 권 (권 제목은 책 정보에서)
    v.mHasCands = mc.length > 0;
    v.mCands = mc.map((b, i) => [b, i]).sort((x, y) => ((s.reads[y[0].id] || []).length > 0) - ((s.reads[x[0].id] || []).length > 0) || x[1] - y[1]).map(([b]) => {
      const n = (s.reads[b.id] || []).length;
      return { label: b.t, sub: [b.a, b.lv, b.pg ? b.pg + '쪽' : '', b.star ? '★' + b.star : '', n ? n + '번 읽음' : ''].filter(Boolean).join(' · '),
        pick: () => {
          const st = this.state, isbn = st.scanIsbn;
          // 시리즈를 고르면 바로 '몇 권째' 칸으로 (바코드로 알아낸 권 제목을 넣어 둠) — 기록하면 이 바코드를 그 권으로 기억
          if (mcSer) { this.openVol(b.id, { via: 'scan', isbn, q: st.mCands.vt, pg: st.mCands.pg }); return; }
          const m = mcSet ? null : this.rememberIsbn(st, isbn, b.id);       // 같은 제목의 판 고르기는 기억, 전집 공통 번호는 매번 고름
          if (m) this.setState({ isbnMap: m });
          this.openRes(b.id, 'scan', null, isbn, mcSet ? 'multi' : 'picked');
        } };
    });
    v.mIsbnNote = mc.length && mcSer ? '바코드 책은 「' + s.mCands.vt + '」' + (s.mCands.a ? ' (' + s.mCands.a + ')' : '') + '이에요. 잠수네엔 이 책이 권마다 따로 없고 시리즈로 있어요. 어느 시리즈의 한 권인지 골라 주세요.'
      : mc.length ? (mcSet ? '바코드 ' + s.scanIsbn + '은(는) 전집·세트의 여러 책이 함께 쓰는 번호예요. 지금 읽은 책을 골라 주세요.'
      : '이 바코드의 책은 잠수네에 같은 제목으로 ' + mc.length + '권(판이 서로 달라요) 있어요. 지은이·쪽수를 보고 골라 주세요. 한 번 고르면 기억해요.')
      : isProdCode(s.scanIsbn) ? '바코드는 잘 읽었어요 (' + s.scanIsbn + '). 그런데 이건 ISBN이 아니라 상품 바코드(UPC)예요. 옛 미국판 책은 뒤표지에 이 바코드만 있는 경우가 많아요. '
        + '판권면(앞쪽 저작권 페이지)이나 뒤표지 글씨의 ISBN(예: 0-14-056657-0)을 아래 칸에 치거나 제목으로 찾아 주세요. 한 번 고르면 이 바코드를 기억해서 다음부턴 찍으면 바로 떠요.'
      : s.scanIsbn ? '바코드는 잘 읽었어요 (' + s.scanIsbn + '). 그런데 이 번호의 책이 잠수네 목록과 아직 이어져 있지 않아요 — 도서관에 없는 판이거나 잠수네에 없는 책일 수 있어요. ' + (s.mTitle ? '인터넷에서 찾은 제목을 넣어 뒀어요. 아래에서 맞는 책을 골라 주세요.' : '제목을 몇 글자 쳐서 골라 주세요.') + ' 한 번 고르면 기억해서 다음부터는 이 바코드로 바로 떠요.' : '';
    v.mLookNote = s.scanIsbn && !mc.length ? lookNote(s.scanIsbn) : '';
    v.mIsbnBack = () => this.setState({ sheet: 'scan', scanIsbn: '' });
    v.mHasSugs = sugs.length > 0;
    v.mShowFields = s.mExpand || (q.length > 0 && sugs.length === 0);
    v.mExpandGo = () => this.setState({ mExpand: true });
    v.mIsEn = s.mLang === 'en';
    v.mLangs = [['ko', '한책'], ['en', '영책']].map(([k, l]) => ({ label: l, on: s.mLang === k, style: pill(s.mLang === k), pick: () => this.setState({ mLang: k }) }));
    v.mLevels = ['J1', 'J2', 'J3', 'J4', 'J5', 'J6'].map((l) => ({ label: l, on: s.mLevel === l, style: pill(s.mLevel === l), pick: () => this.setState({ mLevel: s.mLevel === l ? '' : l }) }));
    const mSave = (read) => {
      const st = this.state, t = st.mTitle.trim();
      if (!t) { this.setState({ mErr: '책 제목을 넣어 주세요' }); return; }
      const pg = parseInt(st.mPages, 10) || 0;
      const b = { t, a: '', lv: st.mLang === 'en' ? st.mLevel : '', rev: 0, star: 0, pg, lang: st.mLang, cat: '', libs: [], sp: 0, newManual: true };
      this.addExtra(b, 'manual', read);
    };
    v.mSaveTodo = () => mSave(false);
    // 다 읽음은 고른 날짜로 · [읽은 쪽수 기록]은 쪽수 넣기 창으로 (책은 저장할 때 만듦)
    const mDate = fromIso(s.mDate) && dnum(s.mDate) <= dnum(TODAY) ? s.mDate : TODAY;
    const mdc = this.dateChips(mDate, (d) => this.setState({ mDate: d }));
    v.mDays = mdc.days; v.mCalStyle = mdc.calStyle; v.mCalLabel = mdc.calLabel; v.mCalOpen = mdc.calOpen;
    v.mDateIso = mdc.iso; v.mDateMax = mdc.max; v.mDateChange = mdc.change;
    v.mReadLabel = (mDate === TODAY ? '오늘' : mdc.label) + ' 다 읽음 기록';
    v.mSaveRead = () => {
      const st = this.state, t = st.mTitle.trim();
      if (!t) { this.setState({ mErr: '책 제목을 넣어 주세요' }); return; }
      const pg = parseInt(st.mPages, 10) || 0;
      const b = { t, a: '', lv: st.mLang === 'en' ? st.mLevel : '', rev: 0, star: 0, pg, lang: st.mLang, cat: '', libs: [], sp: 0, newManual: true };
      this.addExtra(b, 'manual', true, { date: mDate });
    };
    v.mPagesGo = () => {
      const st = this.state, t = st.mTitle.trim();
      if (!t) { this.setState({ mErr: '책 제목을 넣어 주세요' }); return; }
      this.openPages({ man: { t, lang: st.mLang, lv: st.mLang === 'en' ? st.mLevel : '', pg: parseInt(st.mPages, 10) || 0, isbn: st.scanIsbn || '', back: st.scanIsbn ? 'scan' : null },
        prev: 'manual', date: mDate });
    };

    // ---- 공통
    v.toastShow = !!s.toast && !s.sheet; v.toastText = s.toast ? s.toast.text : '';
    v.toastUndo = !!s.toast && !!s.toast.snap; v.toastClose = !!s.toast && !!s.toast.info;
    v.closeToast = () => this.setState({ toast: null });
    v.undo = () => { const t = this.state.toast; if (t && t.snap) this.setState(Object.assign({}, t.snap, { toast: null })); };
    const st8 = this.props.api.status();
    v.syncText = st8.text; v.syncColor = st8.ok ? '#087F5B' : '#D9480F';
    v.syncNow = () => this.props.api.syncNow();
    v.copyFamilyLink = () => this.props.api.copyLink().then((how) => {
      if (how === 'copy') this.setState({ toast: { info: true, text: '가족 설치 링크를 복사했어요. 가족 카톡방 등에 붙여 넣어 주세요 (가족에게만!)' } });
      else if (!how) this.setState({ toast: { info: true, text: '링크를 복사하지 못했어요' } });
    });
    v.ownNote = LIB_DATA ? '소장 여부는 정보나루 장서 파일(' + OWN_V + ') 기준이에요. 칩의 숫자는 그 도서관이 붙인 분류번호(서가 번호)이고, 판이 여럿이면 ·로 다 보여 줘요. 점선·?는 같은 판인지 확실하지 않은 것이에요. 강북은 목록에 보이는 책의 진짜 청구기호를 저절로 받아 두고(폰에 30일 보관), 책을 열면 대출 상태까지 보여 줘요. 월계·월계어린이·장위는 집 컴퓨터에서 모아 넣는 중이에요.'
      : '도서관 장서 파일을 붙이면 소장 도서관과 분류번호가 나와요';
    v.libDiagText = s.libDiag;
    v.libDiagGo = async () => {
      this.setState({ libDiag: '점검 중…' });
      let t;
      try { t = await libDiag(this.props.api.libPost, this.props.api.isbnAsk); } catch (e) { t = '점검 실패: ' + (e && e.message ? e.message : e); }
      this.setState({ libDiag: t });
    };
    v.dataVersion = '잠수네 데이터 ' + String(DATA.v || '').replace(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/, '$1.$2.$3 $4:$5') + ' · 책 ' + ALL.length.toLocaleString('ko-KR') + '권';
    v.navs = [['log', '기록'], ['list', '책 리스트'], ['stats', '통계'], ['settings', '설정']].map(([k, l]) => ({
      label: l, icon: ICONS[k], on: s.tab === k, pick: () => this.setState({ tab: k, sheet: null, res: null, toast: null }),
      style: s.tab === k ? 'color: #191F28; font-weight: 700' : 'color: #B0B8C1',
      pill: '',
      dot: k === 'list' && v.listDot,
    }));
    // 어느 탭에서나 바로 바코드 (아래 메뉴 오른쪽 끝)
    if (!v.openScan) v.openScan = () => this.setState({ sheet: 'scan', res: null, scanCount: 0, toast: null });
    return v;
  }
}

// ---- 구글 시트 저장 (오프라인이면 모아 두었다가 올림)
const SH = {
  '기록': ['id', '날짜', '항목', '분', '레벨', '시각', '만든때'],
  '읽음': ['id', '날짜', '책ID', '제목', '언어', '레벨', '쪽수', '출처', '시각', '만든때'],
  '기타책': ['책ID', '제목', '언어', '레벨', '쪽수', '작가', '출판사', '시리즈', '잠수네연결ID', '영어분류', '기타목록', '출처', '담은날'],
  '책메모': ['책ID', '우리집', '쪽수'],
  '설정': ['키', '값'],
};
const SRC_LABEL = { import: '읽은책 목록', scan: '바코드', search: '찾기', manual: '직접 입력' };
const SRC_CODE = {}; Object.keys(SRC_LABEL).forEach((k) => { SRC_CODE[SRC_LABEL[k]] = k; });
const ACT_NAME = {}, ACT_KEY = {};
ACTS.forEach((a) => { ACT_NAME[a.key] = a.store; ACT_KEY[a.store] = a.key; ACT_KEY[a.name] = a.key; ACT_KEY[a.key] = a.key; });
const SET_KEYS = ['goals', 'grades', 'plans', 'levels', 'isbnMap', 'loanDays'];
const DATA_KEYS = ['entries', 'reads', 'parts', 'extra', 'manual', 'pgFix', 'home', 'goals', 'grades', 'plans', 'levels', 'isbnMap', 'loans', 'loanDays'];
// 빌릴 책·빌린 책: 설정 탭에 책마다 한 줄 ('loan:책ID' → {st, add, ill, pick, out, due}) — 가족 폰끼리 책 단위로 합쳐짐
const LOAN = 'loan:';

function str(v) { return v == null ? '' : String(v); }
function num(v) { const n = Number(v); return isFinite(n) && n > 0 ? n : 0; }
function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
function jsonOr(v, d) { try { const x = JSON.parse(v); return x == null ? d : x; } catch (e) { return d; } }
function canon(v) { try { return JSON.stringify(JSON.parse(v)); } catch (e) { return str(v); } }

function rowsToSrv(data) {
  const srv = {};
  Object.keys(SH).forEach((s) => {
    const m = {}, key = SH[s][0];
    (data[s] || []).forEach((r) => { const id = str(r[key]); if (id) m[id] = r; });
    srv[s] = m;
  });
  return srv;
}
function applyOps(srv, ops) {
  ops.forEach((o) => {
    const m = srv[o.s]; if (!m) return;
    const key = SH[o.s][0];
    if (o.op === 'del') delete m[o.id];
    else if (o.op === 'add') { if (!m[o.id]) m[o.id] = Object.assign({}, o.row, { [key]: o.id }); }
    else m[o.id] = Object.assign({}, o.row, { [key]: o.id });
  });
}

// 시트 → 앱 상태
function srvToState(srv) {
  const manual = {}, extra = [], home = {}, pgFix = {}, reads = {}, entries = [];
  Object.values(srv['기타책']).forEach((r, i) => {
    const id = str(r['책ID']);
    const src = SRC_CODE[str(r['출처'])] || 'manual';
    if (!BK[id]) {
      const link = str(r['잠수네연결ID']), lb = BK[link];
      manual[id] = {
        id, t: str(r['제목']), a: str(r['작가']), lv: str(r['레벨']), pg: num(r['쪽수']), lang: r['언어'] === 'en' ? 'en' : 'ko',
        cat: '', rev: 0, star: 0, libs: [], sp: 0, pub: str(r['출판사']), series: str(r['시리즈']), link,
        sr: lb ? lb.t : '', ec: str(r['영어분류']), manual: src !== 'import', src, row: r,
      };
    }
    if (str(r['기타목록']) === 'O') extra.push({ id, src, added: str(r['담은날']), _i: i });
  });
  extra.sort((a, b) => cmp(b.added, a.added) || b._i - a._i);
  extra.forEach((x) => { delete x._i; });
  Object.values(srv['책메모']).forEach((r) => {
    const id = str(r['책ID']);
    if (str(r['우리집']) === 'O') home[id] = true;
    if (num(r['쪽수'])) pgFix[id] = num(r['쪽수']);
  });
  const all = Object.values(srv['읽음']).filter((r) => str(r['날짜']) && str(r['책ID']))
    .sort((a, b) => cmp(str(a['날짜']), str(b['날짜'])) || cmp(str(a['시각']), str(b['시각'])) || cmp(str(a['만든때']), str(b['만든때'])));
  const ghost = (r) => {
    const id = str(r['책ID']);
    if (!BK[id] && !manual[id]) {
      manual[id] = { id, t: str(r['제목']) || '(알 수 없는 책)', a: '', lv: str(r['레벨']), pg: isPartRow(r) ? 0 : num(r['쪽수']), lang: r['언어'] === 'en' ? 'en' : 'ko', cat: '', rev: 0, star: 0, libs: [], sp: 0, ghost: true };
    }
  };
  // 나눠 읽은 쪽수·그만 읽기 줄 (다 읽은 기록 아님)
  const parts = all.filter(isPartRow).map((r) => {
    ghost(r);
    const stop = str(r['출처']) === STOP_SRC;
    return { id: str(r['id']), b: str(r['책ID']), d: str(r['날짜']), pg: stop ? 0 : num(r['쪽수']), t: str(r['시각']), mk: num(r['만든때']), stop };
  });
  const rr = all.filter((r) => !isPartRow(r));
  rr.forEach((r) => {
    const id = str(r['책ID']), d = str(r['날짜']);
    ghost(r);
    const b = BK[id] || manual[id];
    (reads[id] || (reads[id] = [])).push(d);
    entries.push({ id: 'r' + str(r['id']), key: b.lang === 'en' ? 'read' : 'kor', min: 0, pages: num(r['쪽수']), level: b.lang === 'en' ? str(r['레벨']) : '',
      time: str(r['시각']), mk: num(r['만든때']), book: b.t, src: id, nth: reads[id].length, date: d });
  });
  Object.values(srv['기록']).forEach((r) => {
    entries.push({ id: str(r['id']), key: ACT_KEY[str(r['항목'])] || str(r['항목']), min: num(r['분']), pages: 0, level: str(r['레벨']), time: str(r['시각']), date: str(r['날짜']) });
  });
  entries.sort((a, b) => cmp(a.date, b.date) || cmp(a.time, b.time));
  const st = { entries, reads, parts, extra, manual, pgFix, home };
  const S = srv['설정'];
  const def = { goals: { jip: 30, video: 60, audio: 30, read: 20, kor: 60 }, grades: ['초1'], plans: [1], levels: { jip: 'J3', video: 'JD4', read: 'J3' }, isbnMap: {}, loanDays: 14 };
  SET_KEYS.forEach((k) => { st[k] = S[k] ? jsonOr(S[k]['값'], def[k]) : def[k]; });
  st.loans = {};
  Object.keys(S).forEach((k) => { if (k.startsWith(LOAN)) { const v = jsonOr(S[k]['값'], null); if (v && v.st) st.loans[k.slice(LOAN.length)] = v; } });
  return st;
}

// 앱 상태 → 시트가 가져야 할 모습
function wantRows(s, srv) {
  const out = { '기록': {}, '기타책': {}, '책메모': {}, '설정': {} };
  s.entries.forEach((e) => {
    if (e.src) return;
    out['기록'][e.id] = { id: e.id, '날짜': e.date, '항목': ACT_NAME[e.key] || e.key, '분': e.min, '레벨': e.level || '', '시각': e.time || '' };
  });
  const ex = {}; s.extra.forEach((x) => { ex[x.id] = x; });
  const ids = new Set(Object.keys(srv['기타책']));
  Object.keys(s.manual).forEach((id) => { if (!s.manual[id].ghost) ids.add(id); });
  s.extra.forEach((x) => ids.add(x.id));
  ids.forEach((id) => {
    const b = BK[id] || s.manual[id]; if (!b) return;
    const x = ex[id], r0 = srv['기타책'][id] || {};
    out['기타책'][id] = {
      '책ID': id, '제목': b.t, '언어': b.lang, '레벨': b.lv || '', '쪽수': b.pg || '', '작가': b.a || '', '출판사': b.pub || '', '시리즈': b.series || '',
      '잠수네연결ID': b.link || '', '영어분류': b.ec || '', '기타목록': x ? 'O' : '',
      '출처': x ? (SRC_LABEL[x.src] || '') : (str(r0['출처']) || SRC_LABEL[b.src] || ''),
      '담은날': x ? x.added : (str(r0['담은날']) || ''),
    };
  });
  new Set(Object.keys(s.home).concat(Object.keys(s.pgFix))).forEach((id) => {
    const hm = s.home[id] ? 'O' : '', pg = s.pgFix[id] || '';
    if (hm || pg) out['책메모'][id] = { '책ID': id, '우리집': hm, '쪽수': pg };
  });
  SET_KEYS.forEach((k) => { out['설정'][k] = { '키': k, '값': JSON.stringify(s[k]) }; });
  Object.keys(s.loans || {}).forEach((id) => { out['설정'][LOAN + id] = { '키': LOAN + id, '값': JSON.stringify(s.loans[id]) }; });
  return out;
}
function sameRow(sheet, a, b) {
  if (sheet === '설정') return canon(a['값']) === canon(b['값']);
  return SH[sheet].every((c) => c === '만든때' || str(a[c]) === str(b[c]));
}

function diffOps(s, srv, book, pages) {
  const ops = [], W = wantRows(s, srv);
  ['기록', '기타책', '책메모', '설정'].forEach((sh) => {
    const cur = srv[sh], want = W[sh];
    Object.keys(want).forEach((id) => {
      if (!cur[id]) ops.push({ op: 'add', s: sh, id, row: Object.assign({ '만든때': Date.now() }, want[id]) });
      else if (!sameRow(sh, cur[id], want[id])) ops.push({ op: 'put', s: sh, id, row: Object.assign({}, cur[id], want[id]) });
    });
    if (sh === '기록' || sh === '책메모') Object.keys(cur).forEach((id) => { if (!want[id]) ops.push({ op: 'del', s: sh, id }); });
    if (sh === '설정') Object.keys(cur).forEach((id) => { if (id.startsWith(LOAN) && !want[id]) ops.push({ op: 'del', s: sh, id }); });
  });
  // 읽음: 책마다 날짜 묶음을 맞춤 (날짜만 바뀐 건 그 줄을 고침)
  const byBook = {}, curP = {};
  Object.values(srv['읽음']).forEach((r) => {
    if (isPartRow(r)) { curP[str(r.id)] = r; return; }
    const id = str(r['책ID']); if (id && str(r['날짜'])) (byBook[id] || (byBook[id] = [])).push(r);
  });
  const used = new Set();
  // 시트에 이미 있는 줄에서 온 기록(entries id = 'r'+줄 id)은 새 줄에 쓰지 않음
  //  (12/10 고침: 같은 날 같은 책을 또 다 읽으면 새 줄이 먼저 줄의 시각·만든때를 베껴 가서 순서가 꼬였음)
  const onSrv = (x) => typeof x.id === 'string' && x.id[0] === 'r' && !!srv['읽음'][x.id.slice(1)];
  new Set(Object.keys(byBook).concat(Object.keys(s.reads))).forEach((bid) => {
    const want = (s.reads[bid] || []).slice(), left = [];
    (byBook[bid] || []).forEach((r) => { const i = want.indexOf(str(r['날짜'])); if (i >= 0) want.splice(i, 1); else left.push(r); });
    left.sort((a, b) => cmp(str(a['날짜']), str(b['날짜']))); want.sort();
    while (left.length && want.length) { const r = left.shift(); ops.push({ op: 'put', s: '읽음', id: str(r.id), row: Object.assign({}, r, { '날짜': want.shift() }) }); }
    left.forEach((r) => ops.push({ op: 'del', s: '읽음', id: str(r.id) }));
    want.forEach((d) => {
      const b = book(bid); if (!b) return;
      const e = s.entries.find((x) => x.src === bid && x.date === d && !used.has(x) && !onSrv(x))
        || s.entries.find((x) => x.src === bid && x.date === d && !used.has(x));
      if (e) used.add(e);
      const id = 'P' + uid();
      ops.push({ op: 'add', s: '읽음', id, row: { id, '날짜': d, '책ID': bid, '제목': b.t, '언어': b.lang, '레벨': b.lv || '', '쪽수': (e ? e.pages : pages(b)) || '',
        '출처': e && e.via ? (SRC_LABEL[e.via] || '앱') : '앱', '시각': e ? e.time : '', '만든때': (e && e.mk) || Date.now() } });
    });
  });
  // 나눠 읽은 쪽수·그만 읽기: 줄마다 (가족 폰끼리 줄 단위로 합쳐짐)
  const wantP = {};
  (s.parts || []).forEach((p) => {
    const b = book(p.b);
    wantP[p.id] = { id: p.id, '날짜': p.d, '책ID': p.b, '제목': b ? b.t : '', '언어': b ? b.lang : '', '레벨': b ? b.lv || '' : '',
      '쪽수': p.stop ? '' : p.pg, '출처': p.stop ? STOP_SRC : PART_SRC, '시각': p.t || '', '만든때': p.mk || '' };
  });
  Object.keys(wantP).forEach((id) => {
    const c = curP[id];
    if (!c) ops.push({ op: 'add', s: '읽음', id, row: Object.assign({}, wantP[id], { '만든때': wantP[id]['만든때'] || Date.now() }) });
    else if (!sameRow('읽음', c, wantP[id])) ops.push({ op: 'put', s: '읽음', id, row: Object.assign({}, c, wantP[id], { '만든때': c['만든때'] }) });
  });
  Object.keys(curP).forEach((id) => { if (!wantP[id]) ops.push({ op: 'del', s: '읽음', id }); });
  return ops;
}

// ---- 잠수네 기록 가져오기 (11월 말까지 최종본) — 자료는 암호화 파일(data/imp2611.enc), 가족 폰 중 먼저 연 폰이 한 번
//  읽은책: 같은 날 같은 책(제목)이 이미 있으면 건너뜀, 앱에서 찍은 기록은 ±2일까지 같은 책이면 같은 기록으로 봄
//  집중듣기·영상(잠수네 흘려듣기): 이 날까지는 파일 값이 정답 → 앱에서 잰 그 기간 시간은 지우고 파일 값으로
const IMP_KEY = 'imp2611';
function dayGap(a, b) { return Math.abs((Date.parse(a) - Date.parse(b)) / 86400000); }
function importOps(srv, P) {
  const ops = [], st = { add: 0, same: 0, near: 0, appOnly: 0, books: 0, times: 0, delTimes: 0, delMin: 0 };
  // 판이 다른 같은 제목 책이 한 책으로 묶였던 지난 읽음 줄 → 제 책으로 (그 줄이 아직 그 책일 때만)
  (P.moves || []).forEach((m) => {
    const r = srv['읽음'][m.rid];
    if (r && str(r['책ID']) === m.from && str(r['날짜']) === m.d) { ops.push({ op: 'put', s: '읽음', id: m.rid, row: Object.assign({}, r, { '책ID': m.to }) }); st.moved = (st.moved || 0) + 1; }
  });
  // 기타책 (새 책)
  (P.books || []).forEach((b) => {
    if (srv['기타책'][b['책ID']]) return;
    const row = Object.assign({}, b); delete row.home;
    ops.push({ op: 'add', s: '기타책', id: b['책ID'], row }); st.books++;
  });
  // 우리집 책장 표시 + 책 쪽수 (잠수네 목록의 쪽수와 다르면 '우리집 쪽수'로 맞춤 · 앱 통계는 책 쪽수로 셈)
  const memo = {};
  const memoOf = (id) => memo[id] || (memo[id] = (() => { const m = srv['책메모'][id]; return { '책ID': id, '우리집': m ? str(m['우리집']) : '', '쪽수': m ? str(m['쪽수']) : '' }; })());
  (P.reads || []).forEach((x) => { if (x.home) memoOf(x.id)['우리집'] = 'O'; });
  Object.keys(P.pg || {}).forEach((id) => {
    const want = P.pg[id], book = (typeof BK !== 'undefined' && BK[id]) ? num(BK[id].pg) : num((srv['기타책'][id] || (P.books || []).find((b) => b['책ID'] === id) || {})['쪽수']);
    const m = memoOf(id), cur = num(m['쪽수']) || book;
    if (want && cur !== want) { m['쪽수'] = want === book ? '' : String(want); st.pages = (st.pages || 0) + 1; }
  });
  Object.keys(memo).forEach((id) => {
    const m = memo[id], o = srv['책메모'][id];
    if (str(o && o['우리집']) === m['우리집'] && str(o && o['쪽수']) === m['쪽수']) return;
    if (!o && !m['우리집'] && !m['쪽수']) return;
    ops.push({ op: 'put', s: '책메모', id, row: m });
  });
  // 읽은책
  const lo = P.reads.length ? P.reads.map((x) => x.d).sort()[0] : P.until;
  const shift = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
  const from = shift(lo, -2), to = shift(P.until, 2);
  const rows = Object.values(srv['읽음']).filter((r) => { const d = str(r['날짜']); return d && d >= from && d <= to && !isPartRow(r); });
  const used = new Set();
  const same = (r, x) => str(r['책ID']) === x.id || sameVol(str(r['제목']), x.t);
  P.reads.forEach((x) => {
    let r = rows.find((y) => !used.has(y) && str(y['날짜']) === x.d && same(y, x));
    if (r) { used.add(r); st.same++; return; }
    r = rows.find((y) => !used.has(y) && str(y['출처']) !== '읽은책 목록' && dayGap(str(y['날짜']), x.d) <= 2 && same(y, x));
    if (r) { used.add(r); st.near++; return; }
    if (srv['읽음'][x.rid]) { st.same++; return; }
    ops.push({ op: 'add', s: '읽음', id: x.rid, row: { id: x.rid, '날짜': x.d, '책ID': x.id, '제목': x.t, '언어': x.lang, '레벨': x.lv || '', '쪽수': x.pg || '', '출처': '읽은책 목록', '시각': '', '만든때': '' } });
    st.add++;
  });
  st.appOnly = rows.filter((y) => !used.has(y) && str(y['출처']) !== '읽은책 목록' && str(y['날짜']) <= P.until).length;
  // 시간: 그 기간 앱에서 잰 집중듣기·영상은 지우고 파일 값으로
  const names = { [ACT_NAME.jip]: 1, [ACT_NAME.video]: 1 };
  const tid = new Set((P.times || []).map((t) => t.id));
  if (tid.size) Object.values(srv['기록']).forEach((r) => {
    const id = str(r.id), d = str(r['날짜']);
    if (names[str(r['항목'])] && d && d <= P.until && !tid.has(id)) { ops.push({ op: 'del', s: '기록', id }); st.delTimes++; st.delMin += num(r['분']); }
  });
  (P.times || []).forEach((t) => {
    if (srv['기록'][t.id]) return;
    ops.push({ op: 'add', s: '기록', id: t.id, row: { id: t.id, '날짜': t.d, '항목': ACT_NAME[t.key], '분': t.min, '레벨': t.lv || '', '시각': '', '만든때': '' } });
    st.times++;
  });
  return { ops, st };
}
// 가져온 뒤 잠수네 전체 기록(PDF와 같은 수)과 맞는지: 그 날까지 영어·한글 권수·쪽수, 집중듣기·영상 분
function importText(st) {
  const w = st.want || {}, c = st.check || {};
  const dif = [];
  [['en', '영책'], ['ko', '한책']].forEach(([L, nm]) => {
    const d = ((c[L] || {})['권'] || 0) - ((w[L] || {})['권'] || 0);
    if (d) dif.push(nm + ' ' + (d > 0 ? d + '권 더' : -d + '권 덜'));
  });
  [['en', '영책'], ['ko', '한책']].forEach(([L, nm]) => { if (!dif.some((x) => x.startsWith(nm)) && ((c[L] || {})['쪽'] || 0) !== ((w[L] || {})['쪽'] || 0)) dif.push(nm + ' 쪽수'); });
  ['jip', 'video'].forEach((k) => { if ((c[k] || 0) !== (w[k] || 0)) dif.push((k === 'jip' ? '집듣' : '영상') + ' 시간'); });
  return '11월까지 잠수네 기록을 가져왔어요 · 읽은 책 ' + st.add + '권 더함' + (st.same + st.near ? ' (이미 있던 ' + (st.same + st.near) + '권은 그대로)' : '')
    + ' · 집듣·영상 시간 반영 · ' + (dif.length ? '잠수네 기록과 다른 곳: ' + dif.join(', ') + (st.appOnly ? ' (앱에서만 기록한 책 ' + st.appOnly + '권은 그대로 둠)' : '')
      : '잠수네 전체 기록과 권수·쪽수·시간이 똑같아요');
}
function importCheck(srv, P) {
  const c = { en: { '권': 0, '쪽': 0 }, ko: { '권': 0, '쪽': 0 }, jip: 0, video: 0 };
  // 쪽수는 앱 통계처럼 책마다 하나 (우리집 쪽수 → 잠수네 책 쪽수 → 기타책 쪽수 → 그 줄 쪽수)
  const pg = (r) => { const id = str(r['책ID']), m = srv['책메모'][id];
    return num(m && m['쪽수']) || (typeof BK !== 'undefined' && BK[id] ? num(BK[id].pg) : num((srv['기타책'][id] || {})['쪽수'])) || num(r['쪽수']); };
  Object.values(srv['읽음']).forEach((r) => {
    const d = str(r['날짜']); if (!d || d > P.until || isPartRow(r)) return;
    const L = r['언어'] === 'en' ? 'en' : 'ko'; c[L]['권']++; c[L]['쪽'] += pg(r);
  });
  Object.values(srv['기록']).forEach((r) => {
    const d = str(r['날짜']); if (!d || d > P.until) return;
    const k = ACT_KEY[str(r['항목'])]; if (k === 'jip' || k === 'video') c[k] += num(r['분']);
  });
  return c;
}
async function loadImport(key) {
  const r = await fetch('data/' + IMP_KEY + '.enc?v=1');
  if (!r.ok) return null;
  const buf = new Uint8Array(await r.arrayBuffer());
  if (String.fromCharCode(...buf.slice(0, 4)) !== 'JSU1') return null;
  const k = await crypto.subtle.importKey('raw', b64u(key), 'AES-GCM', false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(4, 16), additionalData: new TextEncoder().encode('jamsu') }, k, buf.slice(16));
  return JSON.parse(await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}

// ---- 한 번만 하는 자료 고침 (가족 폰 어디서 먼저 하든 같은 결과)
// fix1: 읽은책 목록에서 가져올 때 같은 제목의 다른 책(다른 출판사·레벨)에 잘못 붙었던 48권 → 읽은책 목록 그대로의 책으로
const FIX1 = {"fixes":[{"from":"E09083","t":"Madeline","to":"R0622","home":false,"row":{"책ID":"R0622","제목":"Madeline","언어":"en","레벨":"J4","쪽수":23,"작가":"Ludwig Bemelmans","출판사":"키위영어","시리즈":"Madeline 시리즈","잠수네연결ID":"E03801","영어분류":"pic","기타목록":"","출처":"읽은책 목록","담은날":"2026-11-20"}},{"from":"E03768","t":"The Snowy Day","to":"R0623","home":false,"row":{"책ID":"R0623","제목":"The Snowy Day","언어":"en","레벨":"J3","쪽수":32,"작가":"Camilla Reid","출판사":"Nosy Crow","시리즈":"Pip and Posy","잠수네연결ID":"E09979","영어분류":"prd","기타목록":"","출처":"읽은책 목록","담은날":"2026-11-11"}},{"from":"E01644","t":"Shark in the Park","to":"R0624","home":false,"row":{"책ID":"R0624","제목":"Shark in the Park","언어":"en","레벨":"J2","쪽수":22,"작가":"Phil Roxbee Cox","출판사":"Usborne","시리즈":"Usborne Phonics Readers","잠수네연결ID":"E08988","영어분류":"rd","기타목록":"","출처":"읽은책 목록","담은날":"2026-11-05"}},{"from":"E01580","t":"Peanut Butter and Jelly","to":"R0625","home":false,"row":{"책ID":"R0625","제목":"Peanut Butter and Jelly","언어":"en","레벨":"J4","쪽수":64,"작가":"Ben Clanton","출판사":"Tundra Books","시리즈":"A Narwhal and Jelly Book #03","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-11-04"}},{"from":"E01589","t":"Night Animals","to":"R0626","home":false,"row":{"책ID":"R0626","제목":"Night Animals","언어":"en","레벨":"J3","쪽수":10,"작가":"Jenny Wren","출판사":"Campbell Books","시리즈":"First Explorers","잠수네연결ID":"E09871","영어분류":"prd","기타목록":"","출처":"읽은책 목록","담은날":"2026-10-23"}},{"from":"E01949","t":"Just Because","to":"R0627","home":false,"row":{"책ID":"R0627","제목":"Just Because","언어":"en","레벨":"J3","쪽수":32,"작가":"Rebecca Elliott","출판사":"Lion Hudson","시리즈":"Clemmie and Toby #1","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-10-10"}},{"from":"E01545","t":"Henny Penny","to":"R0628","home":false,"row":{"책ID":"R0628","제목":"Henny Penny","언어":"en","레벨":"J3","쪽수":24,"작가":"Gina Kim","출판사":"월드컴","시리즈":"Easy Story House Elementary 1","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-10-09"}},{"from":"E09083","t":"Madeline","to":"R0629","home":true,"row":{"책ID":"R0629","제목":"Madeline","언어":"en","레벨":"J4","쪽수":44,"작가":"Ludwig Bemelmans","출판사":"Puffin Books","시리즈":"Madeline 시리즈","잠수네연결ID":"E03801","영어분류":"pic","기타목록":"","출처":"읽은책 목록","담은날":"2026-07-31"}},{"from":"E03692","t":"Oops!","to":"R0630","home":false,"row":{"책ID":"R0630","제목":"Oops!","언어":"en","레벨":"J1","쪽수":12,"작가":"David Shannon","출판사":"Blue Sky Press","시리즈":"","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-10"}},{"from":"E18764","t":"Tiny Creatures","to":"R0631","home":true,"row":{"책ID":"R0631","제목":"Tiny Creatures","언어":"en","레벨":"J3","쪽수":22,"작가":"Neville Astley","출판사":"Ladybird","시리즈":"Peppa Pig","잠수네연결ID":"E09844","영어분류":"prd","기타목록":"","출처":"읽은책 목록","담은날":"2026-08-05"}},{"from":"E17693","t":"The Moon","to":"R0632","home":true,"row":{"책ID":"R0632","제목":"The Moon","언어":"en","레벨":"J3","쪽수":14,"작가":"Melvin & Gilda Berger","출판사":"Scholastic","시리즈":"Time to Discover: The Solar System","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-07-05"}},{"from":"E01498","t":"Firefighter!","to":"R0633","home":false,"row":{"책ID":"R0633","제목":"Firefighter!","언어":"en","레벨":"J3","쪽수":32,"작가":"Angela Royston","출판사":"DK","시리즈":"DK Readers Level 2","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-22"}},{"from":"K04162","t":"꼭꼭 숨어라!","to":"R0634","home":false,"row":{"책ID":"R0634","제목":"꼭꼭 숨어라!","언어":"ko","레벨":"JK3","쪽수":31,"작가":"카렌 웰레스","출판사":"그린북","시리즈":"WONDERWISE #02","잠수네연결ID":"K13191","영어분류":"","기타목록":"","출처":"읽은책 목록","담은날":"2026-10-08"}},{"from":"K10025","t":"코딱지","to":"R0635","home":false,"row":{"책ID":"R0635","제목":"코딱지","언어":"ko","레벨":"JK2","쪽수":32,"작가":"스테파니 블레이크","출판사":"한울림어린이","시리즈":"까까똥꼬 시몽 #06","잠수네연결ID":"K02579","영어분류":"","기타목록":"","출처":"읽은책 목록","담은날":"2026-09-22"}},{"from":"K12129","t":"도둑을 잡아라","to":"R0636","home":false,"row":{"책ID":"R0636","제목":"도둑을 잡아라","언어":"ko","레벨":"JK2","쪽수":52,"작가":"노인경","출판사":"문학동네","시리즈":"밤이랑 달이랑 #09","잠수네연결ID":"K00939","영어분류":"","기타목록":"","출처":"읽은책 목록","담은날":"2026-09-21"}},{"from":"K35260","t":"똥","to":"R0637","home":false,"row":{"책ID":"R0637","제목":"똥","언어":"ko","레벨":"JK2","쪽수":31,"작가":"조은랑","출판사":"한국헤르만헤세","시리즈":"세밀화 자연관찰","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-09-19"}},{"from":"K13046","t":"새벽","to":"R0638","home":false,"row":{"책ID":"R0638","제목":"새벽","언어":"ko","레벨":"JK4","쪽수":44,"작가":"아베 히로시","출판사":"미래엔아이세움","시리즈":"미래엔그림책 시리즈","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-09-14"}},{"from":"K19576","t":"백조 왕자","to":"R0639","home":true,"row":{"책ID":"R0639","제목":"백조 왕자","언어":"ko","레벨":"JK3","쪽수":36,"작가":"정미희","출판사":"그레이트북스","시리즈":"이야기 마법사 #35","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-30"}},{"from":"K16852","t":"잠자는 숲속의 공주","to":"R0640","home":false,"row":{"책ID":"R0640","제목":"잠자는 숲속의 공주","언어":"ko","레벨":"JK3","쪽수":36,"작가":"이승연","출판사":"그레이트북스","시리즈":"이야기 마법사 #25","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-30"}},{"from":"K11664","t":"돌멩이 수프","to":"R0641","home":true,"row":{"책ID":"R0641","제목":"돌멩이 수프","언어":"ko","레벨":"JK3","쪽수":36,"작가":"장경원","출판사":"그레이트북스","시리즈":"이야기 마법사 #33","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-29"}},{"from":"K21098","t":"이상한 나라의 앨리스","to":"R0642","home":true,"row":{"책ID":"R0642","제목":"이상한 나라의 앨리스","언어":"ko","레벨":"JK6","쪽수":110,"작가":"정은미","출판사":"아람","시리즈":"아람명작문학","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-25"}},{"from":"K11513","t":"여우 누이","to":"R0643","home":false,"row":{"책ID":"R0643","제목":"여우 누이","언어":"ko","레벨":"JK3","쪽수":36,"작가":"정해왕","출판사":"웅진다책","시리즈":"호롱불 옛 이야기 시리즈","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-06"}},{"from":"K09963","t":"깜박깜박 도깨비: 화폐 계산","to":"R0644","home":false,"row":{"책ID":"R0644","제목":"깜박깜박 도깨비: 화폐 계산","언어":"ko","레벨":"JK3","쪽수":40,"작가":"박주연","출판사":"을파소","시리즈":"느낌표 수학동화 논리단계","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-08-06"}},{"from":"K32347","t":"80일간의 세계 일주","to":"R0645","home":true,"row":{"책ID":"R0645","제목":"80일간의 세계 일주","언어":"ko","레벨":"JK6","쪽수":133,"작가":"김문기","출판사":"아람","시리즈":"아람명작문학","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-07-17"}},{"from":"K11771","t":"성냥팔이 소녀","to":"R0646","home":true,"row":{"책ID":"R0646","제목":"성냥팔이 소녀","언어":"ko","레벨":"JK3","쪽수":36,"작가":"김채리","출판사":"그레이트북스","시리즈":"이야기 마법사 #15","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-07"}},{"from":"K09008","t":"세계 옛이야기","to":"R0647","home":true,"row":{"책ID":"R0647","제목":"세계 옛이야기","언어":"ko","레벨":"JK3","쪽수":51,"작가":"전정아","출판사":"그레이트북스","시리즈":"이야기 마법사 #53","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-14"}},{"from":"K01518","t":"선물","to":"R0648","home":true,"row":{"책ID":"R0648","제목":"선물","언어":"ko","레벨":"JK3","쪽수":35,"작가":"김향이","출판사":"책마중","시리즈":"달책빵(=달달책방)","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-13"}},{"from":"K09898","t":"엄지 공주","to":"R0649","home":true,"row":{"책ID":"R0649","제목":"엄지 공주","언어":"ko","레벨":"JK3","쪽수":36,"작가":"오윤선","출판사":"그레이트북스","시리즈":"이야기 마법사 #29","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-09"}},{"from":"K14860","t":"신데렐라","to":"R0650","home":true,"row":{"책ID":"R0650","제목":"신데렐라","언어":"ko","레벨":"JK3","쪽수":36,"작가":"조아영","출판사":"그레이트북스","시리즈":"이야기 마법사 #18","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-09"}},{"from":"K11162","t":"톰 팃 톳","to":"R0651","home":true,"row":{"책ID":"R0651","제목":"톰 팃 톳","언어":"ko","레벨":"JK3","쪽수":29,"작가":"전정아","출판사":"그레이트북스","시리즈":"이야기 마법사 #26","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-01"}},{"from":"K26358","t":"백설 공주","to":"R0652","home":true,"row":{"책ID":"R0652","제목":"백설 공주","언어":"ko","레벨":"JK3","쪽수":36,"작가":"이향안","출판사":"그레이트북스","시리즈":"이야기 마법사 #22","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-19"}},{"from":"K11163","t":"해의 동쪽 달의 서쪽","to":"R0653","home":true,"row":{"책ID":"R0653","제목":"해의 동쪽 달의 서쪽","언어":"ko","레벨":"JK3","쪽수":36,"작가":"김은의","출판사":"그레이트북스","시리즈":"이야기 마법사 #37","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-07"}},{"from":"K10879","t":"벌거벗은 임금님","to":"R0654","home":true,"row":{"책ID":"R0654","제목":"벌거벗은 임금님","언어":"ko","레벨":"JK3","쪽수":36,"작가":"김수경","출판사":"그레이트북스","시리즈":"이야기 마법사 #19","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-07"}},{"from":"K09406","t":"빨간 모자","to":"R0655","home":true,"row":{"책ID":"R0655","제목":"빨간 모자","언어":"ko","레벨":"JK3","쪽수":36,"작가":"정재은","출판사":"그레이트북스","시리즈":"이야기 마법사 #16","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-07"}},{"from":"K12581","t":"우락부락 염소 삼 형제","to":"R0656","home":true,"row":{"책ID":"R0656","제목":"우락부락 염소 삼 형제","언어":"ko","레벨":"JK3","쪽수":36,"작가":"이향안","출판사":"그레이트북스","시리즈":"이야기 마법사 #05","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-07"}},{"from":"K10880","t":"인어 공주","to":"R0657","home":true,"row":{"책ID":"R0657","제목":"인어 공주","언어":"ko","레벨":"JK3","쪽수":36,"작가":"허은실","출판사":"그레이트북스","시리즈":"이야기 마법사 #41","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-06"}},{"from":"K20388","t":"오즈의 마법사","to":"R0658","home":true,"row":{"책ID":"R0658","제목":"오즈의 마법사","언어":"ko","레벨":"JK3","쪽수":36,"작가":"이혜진","출판사":"그레이트북스","시리즈":"이야기 마법사 #46","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-06"}},{"from":"K09695","t":"장화 신은 고양이","to":"R0659","home":true,"row":{"책ID":"R0659","제목":"장화 신은 고양이","언어":"ko","레벨":"JK3","쪽수":36,"작가":"신현배","출판사":"그레이트북스","시리즈":"이야기 마법사 #28","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-06-02"}},{"from":"K12582","t":"빨간 암탉","to":"R0660","home":true,"row":{"책ID":"R0660","제목":"빨간 암탉","언어":"ko","레벨":"JK3","쪽수":36,"작가":"류혜인","출판사":"그레이트북스","시리즈":"이야기 마법사 #02","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-05-30"}},{"from":"K07717","t":"장갑","to":"R0661","home":true,"row":{"책ID":"R0661","제목":"장갑","언어":"ko","레벨":"JK3","쪽수":36,"작가":"김효미","출판사":"그레이트북스","시리즈":"이야기 마법사 #07","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-05-24"}},{"from":"K06445","t":"완벽한 생일 파티","to":"R0662","home":true,"row":{"책ID":"R0662","제목":"완벽한 생일 파티","언어":"ko","레벨":"JK4","쪽수":72,"작가":"양승현","출판사":"그레이트북스","시리즈":"술술이 책방","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-05-05"}},{"from":"K19484","t":"피노키오","to":"R0663","home":true,"row":{"책ID":"R0663","제목":"피노키오","언어":"ko","레벨":"JK3","쪽수":36,"작가":"이혜진","출판사":"그레이트북스","시리즈":"이야기 마법사 #44","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-04-27"}},{"from":"K07660","t":"오늘은 도서관 가는 날","to":"R0664","home":true,"row":{"책ID":"R0664","제목":"오늘은 도서관 가는 날","언어":"ko","레벨":"JK2","쪽수":34,"작가":"콩다콩","출판사":"그레이트북스","시리즈":"내 친구 사회공룡","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-04-19"}},{"from":"K14575","t":"정말 좋은 걸까?","to":"R0665","home":true,"row":{"책ID":"R0665","제목":"정말 좋은 걸까?","언어":"ko","레벨":"JK2","쪽수":34,"작가":"류혜인","출판사":"그레이트북스","시리즈":"내 친구 사회공룡","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-04-19"}},{"from":"K08100","t":"시골 쥐와 도시 쥐","to":"R0666","home":true,"row":{"책ID":"R0666","제목":"시골 쥐와 도시 쥐","언어":"ko","레벨":"JK2","쪽수":25,"작가":"이미애","출판사":"그레이트북스","시리즈":"베스트 이솝우화","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-15"}},{"from":"K12901","t":"황금 거위","to":"R0667","home":true,"row":{"책ID":"R0667","제목":"황금 거위","언어":"ko","레벨":"JK3","쪽수":36,"작가":"박세린","출판사":"그레이트북스","시리즈":"이야기 마법사 #34","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-19"}},{"from":"K00403","t":"나야, 나","to":"R0668","home":true,"row":{"책ID":"R0668","제목":"나야, 나","언어":"ko","레벨":"JK2","쪽수":29,"작가":"최민지","출판사":"그레이트북스","시리즈":"내 친구 사회공룡","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-08"}},{"from":"K18042","t":"우주: 우주여행을 한다면 어떻게 될까요?","to":"R0669","home":false,"row":{"책ID":"R0669","제목":"우주: 우주여행을 한다면 어떻게 될까요?","언어":"ko","레벨":"JK1","쪽수":24,"작가":"프뢰벨유아교육연구소","출판사":"한국프뢰벨","시리즈":"프뢰벨 생생다큐 자연관찰","잠수네연결ID":"","영어분류":"","기타목록":"O","출처":"읽은책 목록","담은날":"2026-03-07"}}],"dropMemo":["E01498","E01580","E01589","E01644","E01949","E03692","E03768","E09083","E17693","E18764","K00403","K01518","K04162","K06445","K07660","K07717","K08100","K09008","K09406","K09695","K09898","K09963","K10025","K10879","K10880","K11162","K11163","K11513","K11664","K11771","K12129","K12581","K12582","K12901","K13046","K14575","K14860","K16852","K18042","K19484","K19576","K20388","K21098","K26358","K32347","K35260"]};
function migrationOps(srv) {
  const ops = [];
  if (!srv['설정']['fix1']) {
    const by = {};
    FIX1.fixes.forEach((f) => { by[f.from + '|' + f.t] = f; });
    FIX1.fixes.forEach((f) => {
      if (!srv['기타책'][f.to]) ops.push({ op: 'add', s: '기타책', id: f.to, row: f.row });
      if (f.home) ops.push({ op: 'put', s: '책메모', id: f.to, row: { '책ID': f.to, '우리집': 'O', '쪽수': '' } });
    });
    const left = {};
    Object.values(srv['읽음']).forEach((r) => {
      const f = by[str(r['책ID']) + '|' + str(r['제목'])];
      if (f) ops.push({ op: 'put', s: '읽음', id: str(r.id), row: Object.assign({}, r, { '책ID': f.to }) });
      else left[str(r['책ID'])] = 1;
    });
    FIX1.dropMemo.forEach((w) => { if (!left[w] && srv['책메모'][w]) ops.push({ op: 'del', s: '책메모', id: w }); });
    ops.push({ op: 'put', s: '설정', id: 'fix1', row: { '키': 'fix1', '값': '1' } });
  }
  if (!srv['설정']['fix2']) ops.push(...fix2Ops(srv));
  if (!srv['설정']['fix3']) {
    // fix3 (12/12): [직접 입력]으로 넣은 'arthur and the baby'(J3 · 30쪽)를 잠수네 「Arthur Adventure 시리즈」의 한 권으로 이음
    //  → 다음에 바코드를 찍어도 이 책(J3)으로 뜸 · 레벨·쪽수는 우리 집이 넣은 그대로
    const r = srv['기타책']['Mmxk8vonhcuxh'];
    if (r && /^arthur and the baby$/i.test(str(r['제목']).trim()) && !str(r['잠수네연결ID'])) {
      ops.push({ op: 'put', s: '기타책', id: 'Mmxk8vonhcuxh', row: Object.assign({}, r, { '제목': 'Arthur and the Baby', '작가': 'Marc Brown', '출판사': 'Little, Brown',
        '시리즈': 'Arthur Adventure 시리즈', '잠수네연결ID': 'E10193', '영어분류': (BK.E10193 && BK.E10193.ec) || str(r['영어분류']), '기타목록': '' }) });
    }
    ops.push({ op: 'put', s: '설정', id: 'fix3', row: { '키': 'fix3', '값': '1' } });
  }
  if (!srv['설정']['fix4']) ops.push(...fix4Ops(srv));
  if (!srv['설정']['fix5']) ops.push(...fix5Ops(srv));
  return ops;
}
// fix5 (12/20): 잠수네 읽은책 목록에서 가져온 책(그 권 레벨이 있음)과 같은 책인데 바코드로 따로 생긴 5권 → 가져온 책으로 합침
//  읽은 기록은 가져온 책으로 옮기고 레벨은 그 책 레벨(잠수네가 매긴 권 레벨), 쪽수는 기록한 그대로(비어 있으면 그 책 쪽수)
//  · Click, Clack, Good Night: 잠수네 J3 ← 바코드로 다른 줄(Click Clack Preschool) J2로 생김 (12/5 기록이 J2로 셈)
//  · A Big Guy Took My Ball!: 제목 끝에 'sike'가 붙은 같은 책
//  · 거꾸로 임금님 · 이상한 그림책: 잠수네 JK3 ← 바코드 책엔 레벨 없음 · 고래밥 탐험대: 같은 책 두 개
const FIX5 = [
  { from: 'Mmxac8cndwm1j', to: 'R0678', t: /^click, clack, good night$/i, isbn: '9781534451087' },
  { from: 'Mmxisv0jeqf0h', to: 'R0258', t: /^a big guy took my ball! sike$/i, isbn: '9781423174912' },
  { from: 'Mmx2sj9ct9oif', to: 'R0698', t: /^거꾸로 임금님$/, isbn: '9788949111698' },
  { from: 'Mmx2skmwc66f9', to: 'R0697', t: /^이상한 그림책$/, isbn: '9788949111704' },
  { from: 'Mmx2v09rgqpxj', to: 'R0696', t: /^고래밥 탐험대$/, isbn: '9791173326059' },
];
function fix5Ops(srv) {
  const ops = [], G = srv['기타책'], R = srv['읽음'];
  let map = {};
  try { map = JSON.parse(str((srv['설정']['isbnMap'] || {})['값']) || '{}') || {}; } catch (e) { map = {}; }
  let mapCh = false;
  FIX5.forEach((f) => {
    const a = G[f.from], b = G[f.to];
    if (!a || !b || str(a['출처']) !== '바코드' || !f.t.test(str(a['제목']).trim())) return;
    Object.values(R).forEach((r) => {
      if (str(r['책ID']) !== f.from) return;
      ops.push({ op: 'put', s: '읽음', id: str(r.id), row: Object.assign({}, r, { '책ID': f.to, '제목': str(b['제목']), '레벨': str(b['레벨']),
        '쪽수': isPartRow(r) ? r['쪽수'] : (num(r['쪽수']) || num(b['쪽수']) || '') }) });
    });
    if (srv['책메모'][f.from]) {
      const m = srv['책메모'][f.from], k = srv['책메모'][f.to];
      if (!k) ops.push({ op: 'put', s: '책메모', id: f.to, row: Object.assign({}, m, { '책ID': f.to }) });
      ops.push({ op: 'del', s: '책메모', id: f.from });
    }
    ops.push({ op: 'del', s: '기타책', id: f.from });
    Object.keys(map).forEach((k) => { if (map[k] === f.from) { map[k] = f.to; mapCh = true; } });
  });
  if (mapCh) ops.push({ op: 'put', s: '설정', id: 'isbnMap', row: { '키': 'isbnMap', '값': JSON.stringify(map) } });
  ops.push({ op: 'put', s: '설정', id: 'fix5', row: { '키': 'fix5', '값': '1' } });
  return ops;
}
// fix4 (12/20): 바코드로 시리즈만 뜨거나 엉뚱한 줄로 들어간 권 바로잡기 (Open Library 시리즈 표기로 확인)
//  · Berenstain Bears and the Spooky Old Tree (9780394839103 · 'Bright and Early Books … BE#23'):
//    First Time Book®(J5) 줄 → Bright and Early Books: Berenstain Bears 줄 · 낱권 레벨 J2 (잠수네 앱) · 40쪽 (Open Library)
//  · the tooth book (9780375810398 · 'A bright and early book -- BE25'): [직접 입력]한 책 → Bright and Early Books: Dr. Seuss 줄의 한 권
//    (레벨 J3 · 38쪽은 우리 집이 넣은 그대로)
//  · Froggy's (9780142406342): 제목이 잘려 있던 것 → Froggy's Day with Dad
function fix4Ops(srv) {
  const ops = [], G = srv['기타책'];
  const put = (id, ch) => ops.push({ op: 'put', s: '기타책', id, row: Object.assign({}, G[id], ch) });
  const ec = (id) => (BK[id] && BK[id].ec) || '';
  const sp = G['Mmxvp5wb6kpb4'];
  if (sp && str(sp['잠수네연결ID']) === 'E10518' && /spooky old tree/i.test(str(sp['제목']))) {
    put('Mmxvp5wb6kpb4', { '제목': 'The Berenstain Bears and the Spooky Old Tree', '작가': 'Stan & Jan Berenstain', '레벨': 'J2', '쪽수': num(sp['쪽수']) || 40,
      '시리즈': 'Bright and Early Books 시리즈: Berenstain Bears', '잠수네연결ID': 'E08959', '영어분류': ec('E08959') || str(sp['영어분류']) });
  }
  const tb = G['Mmxvp4b2z6nes'];
  if (tb && /^the tooth book$/i.test(str(tb['제목']).trim()) && !str(tb['잠수네연결ID'])) {
    put('Mmxvp4b2z6nes', { '제목': 'The Tooth Book', '작가': 'Dr. Seuss (Theo. LeSieg)', '시리즈': 'Bright and Early Books 시리즈: Dr. Seuss',
      '잠수네연결ID': 'E08967', '영어분류': ec('E08967') || str(tb['영어분류']), '기타목록': '' });
  }
  const fr = G['Mmxac9n3c3lsi'];
  if (fr && str(fr['제목']).trim() === "Froggy's" && str(fr['잠수네연결ID']) === 'E09886') put('Mmxac9n3c3lsi', { '제목': "Froggy's Day with Dad" });
  ops.push({ op: 'put', s: '설정', id: 'fix4', row: { '키': 'fix4', '값': '1' } });
  return ops;
}
// fix2 (12/10): '읽는 중인 책'에 남아 있던 3권 바로잡기 — 줄 id를 하나씩 확인하고 그대로일 때만 고침
//  · 밥 한 그릇 뚝딱!: 쪽수 정보 없는 책이라 44쪽이 '쪽수 기록'으로만 두 번 들어감 → 12/2 다 읽음 1번 · 44쪽 (뒤에 다시 넣은 44쪽 줄은 지움)
//  · 마술 가루: 29쪽이 두 번 (두 번째는 [다 읽음]과 함께) → 29쪽 한 번 + 12/7 다 읽음
//  · Froggy Learns to Swim: 12/3 두 번째 다 읽음 줄이 첫 줄의 시각·만든때를 베껴 와서 순서가 꼬임 → 제 시각으로,
//    그걸 고치려고 12/10에 다시 넣은 12/3 기록(쪽수+다 읽음)은 지움
function fix2Ops(srv) {
  const ops = [], R = srv['읽음'];
  const is = (id, bid, d) => { const r = R[id]; return !!r && str(r['책ID']) === bid && str(r['날짜']) === d; };
  const del = (id, bid, d) => { if (is(id, bid, d)) ops.push({ op: 'del', s: '읽음', id }); };
  const memo = (bid, pg) => {
    const m = srv['책메모'][bid];
    if (!m || !num(m['쪽수'])) ops.push({ op: 'put', s: '책메모', id: bid, row: { '책ID': bid, '우리집': m ? str(m['우리집']) : '', '쪽수': pg } });
  };
  // 밥 한 그릇 뚝딱!
  if (is('Qmxdw4wuesi1u', 'K35419', '2026-12-02')) {
    del('Qmxfxp3bdgfhd', 'K35419', '2026-12-02');
    const done = Object.values(R).some((r) => str(r['책ID']) === 'K35419' && str(r['날짜']) === '2026-12-02' && !isPartRow(r));
    if (!done) ops.push({ op: 'add', s: '읽음', id: 'Pfix2K35419', row: { id: 'Pfix2K35419', '날짜': '2026-12-02', '책ID': 'K35419', '제목': str(R['Qmxdw4wuesi1u']['제목']),
      '언어': 'ko', '레벨': str(R['Qmxdw4wuesi1u']['레벨']), '쪽수': 44, '출처': '앱', '시각': '08:17', '만든때': num(R['Qmxdw4wuesi1u']['만든때']) + 1 } });
    memo('K35419', 44);
  }
  // 마술 가루
  if (is('Qmxdvz7tcoblh', 'K35446', '2026-12-07') && is('Pmxfxor8ki68t', 'K35446', '2026-12-07')) {
    del('Qmxfxoqojmqyg', 'K35446', '2026-12-07');
    memo('K35446', 29);
  }
  // Froggy Learns to Swim
  const c2 = R['Pmxci68iir99u'];
  if (c2 && is('Pmxci68iir99u', 'R0231', '2026-12-03') && num(c2['만든때']) === 1796601478640 && is('Qmxci67yjrlc1', 'R0231', '2026-12-03')) {
    ops.push({ op: 'put', s: '읽음', id: 'Pmxci68iir99u', row: Object.assign({}, c2, { '시각': '08:59', '만든때': num(R['Qmxci67yjrlc1']['만든때']) + 1 }) });
  }
  if (is('Qmxgriswp7r02', 'R0231', '2026-12-03') && is('Pmxgritgqcntj', 'R0231', '2026-12-03')) {
    del('Qmxgriswp7r02', 'R0231', '2026-12-03');
    del('Pmxgritgqcntj', 'R0231', '2026-12-03');
  }
  ops.push({ op: 'put', s: '설정', id: 'fix2', row: { '키': 'fix2', '값': '1' } });
  return ops;
}

const Sync = {
  cfg: null, logic: null, srv: null, queue: [], rev: 0, sheetId: '', lastOk: 0, lastLoad: 0, busy: false, err: '', timer: null, retry: null, loading: null,
  KEY: 'jamsu.sync.v1',
  restore() {
    try {
      const o = JSON.parse(localStorage.getItem(this.KEY) || 'null');
      if (o && o.srv && o.api === this.cfg.api) Object.assign(this, { srv: o.srv, queue: o.queue || [], rev: o.rev || 0, sheetId: o.sheetId || '', lastOk: o.lastOk || 0 });
    } catch (e) { /* 저장된 게 깨졌으면 새로 받음 */ }
    return !!this.srv;
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify({ api: this.cfg.api, srv: this.srv, queue: this.queue, rev: this.rev, sheetId: this.sheetId, lastOk: this.lastOk })); }
    catch (e) { this.err = '폰 저장공간이 부족해요'; }
  },
  ui() { if (this.logic && this.logic.props.redraw) this.logic.props.redraw(); },
  async post(body) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 40000);
    try {
      const r = await fetch(this.cfg.api, { method: 'POST', body: JSON.stringify(Object.assign({ k: this.cfg.k }, body)), signal: ctl.signal });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || '저장소 오류');
      return j;
    } catch (e) {
      throw new Error(e.name === 'AbortError' ? '응답이 너무 늦어요' : e instanceof SyntaxError ? '웹 앱 주소를 확인해 주세요' : e instanceof TypeError ? '연결 안 됨' : e.message);
    } finally { clearTimeout(t); }
  },
  watch(prev, next) {
    if (!this.srv || this.applying) return;
    if (DATA_KEYS.some((k) => prev[k] !== next[k])) { clearTimeout(this.timer); this.timer = setTimeout(() => this.check(), 700); }
  },
  check() {
    clearTimeout(this.timer);
    if (!this.srv || !this.logic) return 0;
    const L = this.logic;
    const ops = diffOps(L.state, this.srv, (id) => L.book(id), (b) => L.pages(b));
    if (ops.length) { applyOps(this.srv, ops); this.queue.push(...ops); this.save(); this.flush(); this.ui(); }
    return ops.length;
  },
  async flush() {
    if (this.busy || !this.queue.length) return;
    this.busy = true; this.ui();
    let again = false;
    try {
      const batch = this.queue.slice(0, 300);
      const res = await this.post({ a: 'ops', ops: batch });
      this.queue.splice(0, batch.length);
      const expect = this.rev + (res.done ? 1 : 0);
      this.rev = res.rev; this.sheetId = res.sheetId || this.sheetId; this.lastOk = Date.now(); this.err = '';
      this.save();
      if (res.rev !== expect) this.stale = true;
      again = this.queue.length > 0;
    } catch (e) {
      this.err = e.message;
      clearTimeout(this.retry); this.retry = setTimeout(() => this.flush(), 20000);
    } finally { this.busy = false; this.ui(); }
    if (again) return this.flush();
    if (this.stale && !this.queue.length) { this.stale = false; this.load(); }
  },
  // 시트 전체를 받아서 앱에 반영 (다른 가족이 기록한 것도 들어옴)
  load() {
    if (this.loading) return this.loading;
    this.loading = (async () => {
      try {
        this.check();
        if (this.queue.length) await this.flush();
        const res = await this.post({ a: 'load' });
        const srv = rowsToSrv(res.data || {});
        if (this.queue.length) applyOps(srv, this.queue);
        const mig = migrationOps(srv);
        if (mig.length) { applyOps(srv, mig); this.queue.push(...mig); }
        Object.assign(this, { srv, rev: res.rev, sheetId: res.sheetId || this.sheetId, lastOk: Date.now(), lastLoad: Date.now(), err: '' });
        this.save();
        this.rebuild();
        if (this.queue.length) this.flush();
        this.runImport();
        return true;
      } catch (e) { this.err = e.message; this.ui(); throw e; }
      finally { this.loading = null; }
    })();
    return this.loading;
  },
  // 앱 설정이 아닌 점검용 한 줄 (같은 키가 아직 안 올라갔으면 바꿔치기)
  putSetting(key, val) {
    if (!this.srv) return;
    const op = { op: 'put', s: '설정', id: key, row: { '키': key, '값': val } };
    if (!this.busy) this.queue = this.queue.filter((o) => !(o.s === '설정' && o.id === key && o.op === 'put'));
    applyOps(this.srv, [op]); this.queue.push(op); this.save(); this.flush();
  },
  // 잠수네 기록 가져오기 (시트를 막 받아 온 뒤에만 · 한 번)
  async runImport() {
    if (!this.srv || this.srv['설정'][IMP_KEY] || !this.cfg || !this.cfg.d || this.importing) return null;
    this.importing = true;
    try {
      const P = await loadImport(this.cfg.d);
      if (!P || !this.srv || this.srv['설정'][IMP_KEY]) return null;
      const srv = this.srv;
      const { ops, st } = importOps(srv, P);
      applyOps(srv, ops);
      st.check = importCheck(srv, P); st.want = P.check; st.at = new Date().toISOString();
      const mark = { op: 'put', s: '설정', id: IMP_KEY, row: { '키': IMP_KEY, '값': JSON.stringify(st) } };
      applyOps(srv, [mark]);
      this.queue.push(...ops, mark);
      this.save(); this.rebuild();
      if (this.logic) this.logic.setState({ toast: { info: true, long: true, text: importText(st) } });
      this.flush();
      return st;
    } catch (e) { return null; /* 이번엔 못 가져옴 → 다음에 시트를 받을 때 다시 */ }
    finally { this.importing = false; }
  },
  runMigrations() {
    if (!this.srv) return 0;
    const mig = migrationOps(this.srv);
    if (mig.length) { applyOps(this.srv, mig); this.queue.push(...mig); this.save(); }
    return mig.length;
  },
  rebuild() {
    if (!this.logic) return;
    this.applying = true;
    try { this.logic.setState(srvToState(this.srv)); } finally { this.applying = false; }
  },
  status() {
    if (this.busy) return { ok: true, text: '저장하는 중…' };
    if (this.queue.length) return { ok: false, text: '아직 안 올라간 기록 ' + this.queue.length + '건 · ' + (this.err ? '인터넷 연결되면 자동으로 올라가요 (' + this.err + ')' : '곧 올라가요') };
    if (this.err) return { ok: false, text: '구글 시트 연결 확인 필요 · ' + this.err };
    if (this.lastOk) { const d = new Date(this.lastOk); return { ok: true, text: '모두 구글 시트에 저장됨 · ' + fmtD(isoOf(d)) + ' ' + d.toTimeString().slice(0, 5) }; }
    return { ok: false, text: '아직 구글 시트와 연결 전이에요' };
  },
};

// ---- 바코드 (폰 카메라 + 크롬 내장 바코드 인식)
function isbnOk(v) {
  if (!/^97[89]\d{10}$/.test(v)) return false;
  let s = 0;
  for (let i = 0; i < 12; i++) s += (+v[i]) * (i % 2 ? 3 : 1);
  return (10 - (s % 10)) % 10 === +v[12];
}

// ISBN이 아닌 상품 바코드 번호 (UPC-A 12자리 · UPC-E 8자리 · 978/979가 아닌 EAN-13) — 앞의 0을 맞춰 같은 번호로
function prodCode(raw, fmt) {
  const v = String(raw || '').replace(/\D/g, '');
  if (isbnIn(v)) return '';
  if (/^upc_a$/.test(fmt) && v.length === 12) return v;
  if (/^(upc_e|ean_8)$/.test(fmt) && v.length === 8) return v;
  if ((fmt === 'ean_13' || !fmt) && v.length === 13) return v[0] === '0' ? v.slice(1) : v;
  if (!fmt && v.length === 12) return v;
  return '';
}
function isProdCode(v) { v = String(v || ''); return /^\d{8}$|^\d{12,13}$/.test(v) && !/^97[89]\d{10}$/.test(v); }
// 읽은 값에서 ISBN 찾기 (부가기호 5자리가 같이 붙어 오는 경우 대비)
function isbnIn(raw) {
  const v = String(raw || '').replace(/\D/g, '');
  if (isbnOk(v)) return v;
  return (v.match(/97[89]\d{10}/g) || []).find(isbnOk) || '';
}

// ---- ISBN 글자 읽기: 바코드 없이 'ISBN 978-0-141-36220-5'처럼 글자로만 적힌 책 (뒤표지·판권면)
// 글자 읽기 엔진(tesseract.js, 약 6MB)은 처음 필요할 때 한 번만 받고, 그다음엔 폰에 저장된 걸 씀
function isbn10ok(v) { if (!/^\d{9}[\dX]$/.test(v)) return false; let s = 0; for (let i = 0; i < 10; i++) s += (v[i] === 'X' ? 10 : +v[i]) * (10 - i); return s % 11 === 0; }
function isbn10to13(v) { const c = '978' + v.slice(0, 9); let s = 0; for (let i = 0; i < 12; i++) s += (+c[i]) * (i % 2 ? 3 : 1); return c + ((10 - s % 10) % 10); }
// 읽은 글자에서 ISBN 찾기: 13자리(978·979, 검사 숫자 맞음)는 확실, 10자리는 'ISBN' 글자가 같은 줄에 있을 때만 확실
function isbnFromText(txt) {
  const out = [];
  String(txt || '').toUpperCase().replace(/[‐‑‒–—―]/g, '-').split(/\n+/).forEach((line) => {
    const fixed = line.replace(/[0-9OILSB][0-9OILSB\- ]{8,}[0-9OILSBX]/g, (m) => m.replace(/O/g, '0').replace(/[IL]/g, '1').replace(/S/g, '5').replace(/B/g, '8'));
    const labeled = /[I1][S5]B?N/.test(line);
    const re = /(\d[\d\- ]{8,20}[\dX])/g; let m;
    while ((m = re.exec(fixed))) {
      const d = m[1].replace(/[^\dX]/g, '');
      for (let i = 0; i + 13 <= d.length; i++) { const v = d.slice(i, i + 13); if (isbnOk(v)) out.push({ isbn: v, sure: true }); }
      if (d.length === 10 && isbn10ok(d)) out.push({ isbn: isbn10to13(d), sure: labeled });
      // 'ISBN 0-590-44682-7 4 99'처럼 뒤에 다른 숫자가 붙어 읽힌 10자리 (ISBN 글자가 같은 줄에 있을 때만 · 앞 10자리)
      else if (labeled && d.length > 10 && !/X/.test(d.slice(0, 9)) && isbn10ok(d.slice(0, 10))) out.push({ isbn: isbn10to13(d.slice(0, 10)), sure: true });
    }
  });
  return out;
}
// 글자 읽기 전 손질 (회색 g, 너비 w, 높이 h): 밝기 늘이기 + 크기 바꾸기, bin이면 주변 밝기 기준 흑백까지, inv면 밝기 뒤집기(흰 글자용)
//  밝기 늘이기는 최대 약 2.7배까지만: ISBN 글자만 작게 있는 화면(바코드 없는 책)에선 어두운 1%가 글자가 아니라 종이 잡티라
//  끝까지 늘이면 잡티가 글자처럼 커져서 하나도 못 읽었음 (흉내 사진 12종 중 2종만 읽힘 → 늘이기 제한 후 대부분)
const OCR_MIN_SPAN = 96;
function ocrPrep(g, w, h, scale, bin, inv) {
  if (inv) { const r = new Uint8Array(g.length); for (let i = 0; i < g.length; i++) r[i] = 255 - g[i]; g = r; }
  const hist = new Uint32Array(256); for (let i = 0; i < g.length; i++) hist[g[i]]++;
  let lo = 0, hi = 255, acc = 0; const cut = g.length * 0.01;
  for (lo = 0; lo < 255 && (acc += hist[lo]) < cut; lo++);
  acc = 0; for (hi = 255; hi > 0 && (acc += hist[hi]) < cut; hi--);
  if (hi - lo < OCR_MIN_SPAN) lo = Math.max(0, hi - OCR_MIN_SPAN);
  const span = Math.max(1, hi - lo);
  const W = Math.max(1, Math.round(w * scale)), H = Math.max(1, Math.round(h * scale)), c = new Uint8ClampedArray(W * H);
  for (let y = 0; y < H; y++) {
    const sy = Math.min(h - 1.001, y / scale), y0 = Math.max(0, sy | 0), fy = sy - y0;
    for (let x = 0; x < W; x++) {
      const sx = Math.min(w - 1.001, x / scale), x0 = Math.max(0, sx | 0), fx = sx - x0, i = y0 * w + x0;
      const v = (g[i] * (1 - fx) + g[Math.min(i + 1, g.length - 1)] * fx) * (1 - fy) + (g[Math.min(i + w, g.length - 1)] * (1 - fx) + g[Math.min(i + w + 1, g.length - 1)] * fx) * fy;
      c[y * W + x] = ((v - lo) * 255) / span;
    }
  }
  if (!bin) return { data: c, w: W, h: H };
  const ii = new Float64Array((W + 1) * (H + 1));
  for (let y = 1; y <= H; y++) { let row = 0; for (let x = 1; x <= W; x++) { row += c[(y - 1) * W + x - 1]; ii[y * (W + 1) + x] = ii[(y - 1) * (W + 1) + x] + row; } }
  const r = Math.max(8, Math.round(Math.min(W, H) / 16)), o = new Uint8ClampedArray(W * H);
  for (let y = 0; y < H; y++) {
    const y1 = Math.max(0, y - r), y2 = Math.min(H, y + r + 1);
    for (let x = 0; x < W; x++) {
      const x1 = Math.max(0, x - r), x2 = Math.min(W, x + r + 1);
      const mean = (ii[y2 * (W + 1) + x2] - ii[y1 * (W + 1) + x2] - ii[y2 * (W + 1) + x1] + ii[y1 * (W + 1) + x1]) / ((y2 - y1) * (x2 - x1));
      o[y * W + x] = c[y * W + x] < mean * 0.88 ? 0 : 255;
    }
  }
  return { data: o, w: W, h: H };
}
function grayOf(src, sx, sy, sw, sh, maxW) {
  const k = Math.min(1, maxW / sw), w = Math.max(1, Math.round(sw * k)), h = Math.max(1, Math.round(sh * k));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); if (!g) return null;
  g.drawImage(src, sx, sy, sw, sh, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data, out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) >> 8;
  return { g: out, w, h };
}
function grayCanvas(o) {
  const c = document.createElement('canvas'); c.width = o.w; c.height = o.h;
  const g = c.getContext('2d'), im = g.createImageData(o.w, o.h);
  for (let i = 0; i < o.data.length; i++) { im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = o.data[i]; im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0);
  return c;
}
// 약속(promise)이 ms 안에 안 끝나면 'timeout' 오류 — 글자 읽기 엔진·바코드 인식이 멈춰 버려도 화면이 굳지 않게
function withTO(p, ms) {
  let t;
  return Promise.race([p, new Promise((ok, no) => { t = setTimeout(() => no(new Error('timeout')), ms); })]).finally(() => clearTimeout(t));
}
function isbnKnown(v, sc) { return !!(ISB[v] || (typeof ISM !== 'undefined' && (ISM[v] || []).length) || (sc && sc.known && sc.known(v))); }
const Ocr = {
  w: null, loading: null,
  load() {
    if (this.w) return Promise.resolve(this.w);
    if (!this.loading) {
      this.loading = (async () => {
        const base = new URL('./ocr/', location.href).href;
        if (!window.Tesseract) {
          await new Promise((ok, no) => {
            const sc = document.createElement('script'); sc.src = base + 'tesseract.min.js'; sc.onload = ok; sc.onerror = () => no(new Error('글자 읽기 파일을 못 받음'));
            document.head.appendChild(sc); setTimeout(() => no(new Error('글자 읽기 파일 시간 초과')), 60000);
          });
        }
        const w = await window.Tesseract.createWorker('eng', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base, gzip: true });
        await w.setParameters({ tessedit_char_whitelist: '0123456789-XISBN: ', tessedit_pageseg_mode: '11', user_defined_dpi: '300' });
        this.w = w;
        return w;
      })();
      this.loading.catch(() => { this.loading = null; });
    }
    return this.loading;
  },
  busy: 0, dead: null,
  async read(canvas) {
    const w = await this.load();
    this.busy += 1;
    try { const r = await w.recognize(canvas); return (r && r.data && r.data.text) || ''; }
    finally { this.busy -= 1; if (this.dead && !this.busy) { const x = this.dead; this.dead = null; try { x.terminate(); } catch (e) { /* 무시 */ } } }
  },
  // 바코드 창을 닫을 때 글자 읽기가 한창이면 끝난 뒤에 끔 (도중에 끄면 엔진 안에서 오류가 남: 12/12 뒤로가기로 빨리 닫을 때)
  stop() { const w = this.w; this.w = null; this.loading = null; if (!w) return; if (this.busy) { this.dead = w; return; } try { w.terminate(); } catch (e) { /* 무시 */ } },
};

const Scanner = {
  el: null, stream: null, track: null, det: null, timer: null, last: '', lastAt: 0, cand: null, onCode: null, onMsg: null, onDiag: null,
  cams: [], camIdx: -1, caps: {}, tick: 0, seenAt: 0, startAt: 0, canvas: null, busyFocus: false,
  zoom: 1, hwz: 1, dz: 1, pinchAt: 0, zoomAt: 0, msgAt: 0, curMsg: '', idleAt: 0, idleN: 0, box: null, area: null, zlabel: null,
  ring: null, pbtn: null, finput: null, diag: null, diagT: null, lockT: null, reviving: false,
  async detector() {
    if (this.det) return this.det;
    if (!('BarcodeDetector' in window)) return null;
    // 책 ISBN(EAN-13)과 도서관 등록번호 바코드(Code 128/39 등)를 같이 읽음 → 잘못 찍었을 때 알려 주려고
    // ISBN(EAN-13)과 같은 계열만 읽음. 흐린 ISBN 바코드를 ITF(물류용) 등으로 잘못 읽어
    // "도서관 바코드예요" 같은 엉뚱한 안내가 뜨던 걸 막음 (실제 기록에 8번)
    let fm = ['ean_13', 'ean_8', 'upc_a', 'upc_e'];
    try { const sup = await window.BarcodeDetector.getSupportedFormats(); if (sup && sup.length) fm = fm.filter((f) => sup.includes(f)); } catch (e) { /* 그대로 */ }
    try { this.det = new window.BarcodeDetector({ formats: fm.length ? fm : ['ean_13'] }); } catch (e) {
      try { this.det = new window.BarcodeDetector({ formats: ['ean_13'] }); } catch (e2) { this.det = null; }
    }
    return this.det;
  },
  // 같은 안내를 너무 자주 바꾸지 않게
  msg(t, force) {
    const now = Date.now();
    if (!this.onMsg || (t === this.curMsg && !force)) return;
    if (!force && now - this.msgAt < 900) return;
    this.curMsg = t; this.msgAt = now; this.onMsg(t);
  },
  // 네모 칸 색: 바코드가 보이면 노랑, 읽으면 초록
  flash(kind) {
    const b = this.box; if (!b) return;
    b.style.borderColor = kind === 'ok' ? '#22C55E' : kind === 'seen' ? '#FACC15' : '#63E6BE';
    clearTimeout(this.flashT);
    if (kind) this.flashT = setTimeout(() => { if (this.box) this.box.style.borderColor = '#63E6BE'; }, kind === 'ok' ? 900 : 500);
  },
  async open(deviceId) {
    const size = { width: { ideal: 2560 }, height: { ideal: 1440 } };
    const v = deviceId ? Object.assign({ deviceId: { exact: deviceId } }, size) : Object.assign({ facingMode: { ideal: 'environment' } }, size);
    return navigator.mediaDevices.getUserMedia({ audio: false, video: v });
  },
  // 초점은 계속 맞추기 + 확대 (폰을 20~30cm 떨어뜨려도 바코드가 크게 → 가까이 대서 흐려지는 걸 막음)
  async tune() {
    const t = this.track; if (!t) return;
    this.caps = (t.getCapabilities && t.getCapabilities()) || {};
    if ((this.caps.focusMode || []).includes('continuous')) { try { await t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (e) { /* 안 되는 폰도 있음 */ } }
    if (!(this.caps.zoom && this.caps.zoom.max > 1.05) && !this.zoomSaved) this.zoom = Math.min(this.zoom, 1.8);
    await this.setZoom(this.zoom, true);
  },
  // 확대: 카메라 자체 확대가 되면 그걸로, 모자라는 만큼은 화면 확대(+ 인식할 때도 가운데를 크게 잘라 봄)
  async setZoom(z, now) {
    z = Math.max(1, Math.min(4, z || 1));
    this.zoom = z;
    const zc = this.caps.zoom, t = this.track;
    let hz = 1;
    if (zc && zc.max > 1.05 && t) {
      hz = Math.max(zc.min || 1, Math.min(zc.max, z));
      const ts = Date.now();
      if (now || ts - this.zoomAt > 90) {
        this.zoomAt = ts;
        try { await t.applyConstraints({ advanced: [{ zoom: hz }] }); } catch (e) { hz = 1; }
      } else hz = this.hwz;
    }
    this.hwz = hz;
    this.dz = Math.max(1, z / hz);
    if (this.el) { this.el.style.transform = this.dz > 1.02 ? 'scale(' + this.dz.toFixed(2) + ')' : ''; this.el.style.transformOrigin = '50% 50%'; }
    this.label();
  },
  // 화면 위 작은 글씨: 확대 배율 · 화질 · 초점 방식 · 앱 판
  label() {
    if (!this.zlabel) return;
    const st = (this.track && this.track.getSettings && this.track.getSettings()) || {};
    const fm = this.caps.focusMode || [];
    const af = this.fixedAt ? '초점 고정 ' + Math.round(this.fixedAt * 100) + 'cm' : fm.includes('continuous') ? '자동초점' : fm.length ? '초점 ' + fm.join('/') : '초점 조절 불가';
    const res = st.width && st.height ? Math.max(st.width, st.height) + '×' + Math.min(st.width, st.height) : '';
    const ver = typeof APP_BUILD !== 'undefined' ? '판 ' + APP_BUILD : '';
    const oc = this.ocrN > 0 ? (this.ocrOff ? '글자 읽기 멈춤' : '글자 읽기 ' + this.ocrN + '번') : '';
    this.zlabel.textContent = [this.zoom.toFixed(1) + '배' + (this.hwz > 1.01 ? '' : ' (화면 확대)'), res, af, this.focusing ? '초점 맞추는 중…' : '톡 = 초점', oc, ver].filter(Boolean).join(' · ');
  },
  // 카메라 이름의 번호: 'camera2 0, facing back'(대부분) · 'camera 0, facing back'(이 집 폰) 둘 다 → 0이 보통 주 카메라
  camNo(d) { const m = /camera2?\s+(\d+)/i.exec((d && d.label) || ''); return m ? +m[1] : 99; },
  // 자동초점이 되는 카메라인가 (광각·접사 보조 카메라는 초점이 고정이라 가까운 바코드가 흐림)
  hasAF(caps) { const fm = (caps && caps.focusMode) || []; return fm.includes('continuous') || fm.includes('single-shot'); },
  curId() { try { return this.track.getSettings().deviceId || ''; } catch (e) { return ''; } },
  // 뒤 카메라를 번호 순서(주 카메라 먼저)로 보면서 자동초점이 되는 첫 카메라를 고름. 고른 카메라는 기억
  async pickCam(el) {
    const info = {}, log = [];
    const note = (d, af) => { info[d.deviceId] = af; log.push([d.label, (this.caps.focusMode || []).join('/')]); };
    const now0 = this.cams.find((d) => d.deviceId === this.curId());
    const first = this.curId();
    if (now0) note(now0, this.hasAF(this.caps));
    let chosen = -1;
    for (let i = 0; i < this.cams.length && chosen < 0; i++) {
      const d = this.cams[i];
      if (info[d.deviceId] === false) continue;
      if (this.curId() !== d.deviceId) {
        try { if (!(await this.start(el, d.deviceId))) return; } catch (e) { info[d.deviceId] = false; log.push([d.label, 'x:' + String((e && e.name) || e).slice(0, 30) + (this.lastErr ? '/' + this.lastErr.slice(0, 30) : '')]); continue; }
        if (info[d.deviceId] === undefined) note(d, this.hasAF(this.caps));
      }
      if (info[d.deviceId]) chosen = i;
    }
    if (chosen < 0 && this.cams.length) {
      // 자동초점 카메라가 하나도 없으면 주 카메라(번호가 가장 작은 것)로
      if (this.curId() !== this.cams[0].deviceId) { try { await this.start(el, this.cams[0].deviceId); } catch (e) { /* 그대로 */ } }
    }
    if (!this.track && this.el === el) {
      try { await this.start(el, first || ''); } catch (e) { try { await this.start(el, ''); } catch (e2) { /* 아래에서 안내 */ } }
    }
    this.camIdx = this.cams.findIndex((d) => d.deviceId === this.curId());
    this.probe = log;
    try { if (chosen >= 0) localStorage.setItem('jamsu.cam.v2', this.cams[chosen].deviceId); } catch (e) { /* 무시 */ }
  },
  async listCams() {
    try {
      const all = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
      let back = all.filter((d) => /back|rear|environment|후면/i.test(d.label));
      if (!back.length) back = all;
      this.cams = back.sort((x, y) => this.camNo(x) - this.camNo(y));
    } catch (e) { this.cams = []; }
  },
  // 폰은 카메라 두 개를 동시에 못 여는 경우가 많음 → 다른 카메라를 열기 전에 지금 카메라를 먼저 끔
  // (예전엔 켠 채로 다른 카메라를 열어서, 이 집 폰에선 주 카메라가 안 열리고 초점 고정 광각 카메라만 쓰였음)
  async start(el, deviceId) {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null; this.track = null;
      try { el.srcObject = null; } catch (e) { /* 무시 */ }
      await this.wait(250);
    }
    let stream;
    try { stream = await this.open(deviceId); } catch (e) {
      this.lastErr = String((e && e.name) || e);
      if (!deviceId) throw e;
      await this.wait(600);                                       // 카메라가 풀릴 때까지 잠깐 기다렸다가
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { deviceId: { exact: deviceId } } });
    }
    if (this.el !== el) { stream.getTracks().forEach((t) => t.stop()); return false; }
    this.stream = stream; this.track = stream.getVideoTracks()[0];
    // 폰 카메라 앱을 열었다 오면 이 카메라가 끊길 수 있음 → 화면에 돌아오면 다시 켬
    try { const tr = this.track; tr.addEventListener('ended', () => { if (this.track === tr && !document.hidden) this.revive(); }); } catch (e) { /* 무시 */ }
    el.muted = true; el.setAttribute('playsinline', ''); el.srcObject = stream;
    try { await el.play(); } catch (e) { /* 자동 재생이 막혀도 인식은 계속 */ }
    await this.tune();
    return true;
  },
  async revive() {
    if (this.reviving || !this.el) return;
    this.reviving = true;
    try {
      const dev = this.cams[this.camIdx] ? this.cams[this.camIdx].deviceId : '';
      await this.start(this.el, dev);
    } catch (e) { this.msg('카메라를 켤 수 없어요 · 닫았다가 다시 열어 주세요', true); }
    this.reviving = false;
  },
  // 두 손가락 벌리기/오므리기 = 확대/축소
  pinch(area) {
    let d0 = 0, z0 = 1;
    const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    this.onTs = (e) => { if (e.touches.length === 2) { d0 = dist(e.touches); z0 = this.zoom; this.pinchAt = Date.now(); } };
    this.onTm = (e) => { if (e.touches.length === 2 && d0) { e.preventDefault(); this.pinchAt = Date.now(); this.setZoom(z0 * dist(e.touches) / d0); } };
    this.onTe = (e) => {
      if (e.touches.length < 2 && d0) { d0 = 0; this.pinchAt = Date.now(); this.setZoom(this.zoom, true); }
    };
    area.style.touchAction = 'none';
    area.addEventListener('touchstart', this.onTs, { passive: true });
    area.addEventListener('touchmove', this.onTm, { passive: false });
    area.addEventListener('touchend', this.onTe, { passive: true });
    area.addEventListener('touchcancel', this.onTe, { passive: true });
  },
  async attach(el, onCode, onMsg) {
    if (el === this.el) return;
    this.stop();
    if (!el) return;
    this.el = el; this.onCode = onCode; this.onMsg = onMsg; this.curMsg = ''; this.msgAt = 0;
    this.sid = (this.sid || 0) + 1;
    this.area = el.parentElement;
    this.box = this.area ? this.area.querySelector('[data-scanbox]') : null;
    this.zlabel = this.area ? this.area.querySelector('[data-zoom]') : null;
    let mem = '';
    try { localStorage.removeItem('jamsu.cam.v1'); localStorage.removeItem('jamsu.zoom'); mem = localStorage.getItem('jamsu.cam.v2') || ''; } catch (e) { /* 무시 */ }
    this.zoomSaved = false; this.fixedAt = 0; this.bestSharp = 0; this.focusing = false; this.idleN = 0; this.diag = null;
    this.zoom = 1; this.zoomSaved = false;            // 늘 1배로 시작 (두 손가락으로 벌리면 그 화면에서만 확대)
    try { localStorage.removeItem('jamsu.zoom2'); } catch (e) { /* 무시 */ }
    if (!(await this.detector())) { this.msg('이 브라우저는 바코드 인식이 안 돼요 · 아래에서 찾아 주세요', true); return; }
    if (this.el !== el) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { this.msg('카메라를 쓸 수 없어요 · 아래에서 찾아 주세요', true); return; }
    this.msg('카메라 켜는 중…', true);
    try {
      let ok = false;
      if (mem) { try { ok = await this.start(el, mem); } catch (e) { ok = false; } if (this.el !== el) return; }
      if (!ok && !(await this.start(el, ''))) return;
    } catch (e) {
      if (this.el === el) this.msg('카메라 권한을 허용해 주세요 (주소창 자물쇠)', true);
      return;
    }
    await this.listCams();
    this.camIdx = this.cams.findIndex((d) => d.deviceId === this.curId());
    // 여러 카메라 폰: 주 카메라부터 보면서 자동초점이 되는 카메라로 (크롬이 초점 고정 광각 카메라를 먼저 고르는 폰이 있음)
    this.probe = [];
    if (this.cams.length > 1 && (this.camIdx !== 0 || !this.hasAF(this.caps))) await this.pickCam(el);
    if (this.el !== el) return;
    if (!this.track) { this.msg('카메라를 켤 수 없어요 · 닫았다가 다시 열어 주세요', true); return; }
    if (this.el !== el) return;
    if (this.area && !this.onTs) this.pinch(this.area);
    this.onVis = () => { if (!document.hidden && this.el && (!this.track || this.track.readyState === 'ended')) this.revive(); };
    document.addEventListener('visibilitychange', this.onVis);
    this.msg('바코드나 ISBN 숫자를 네모 칸에 맞춰 주세요', true);
    this.startAt = Date.now(); this.idleAt = Date.now(); this.seenAt = 0;
    this.codeAt = Date.now(); this.ocrAt = 0; this.ocrN = 0; this.ocrBusy = false; this.ocrOff = false; this.ocrSaid = false; this.ocr10 = '';
    this.ocrFail = 0; this.ocrVotes = {}; this.ocrCand = ''; this.detTO = 0;
    this.diagInit();
    // 자동초점이 되는 카메라가 없으면 처음부터 알려 주고 '폰 카메라로 찍기'를 보여 줌
    if (!this.hasAF(this.caps)) {
      this.msg('초점이 고정된 카메라예요 · 흐리면 폰 카메라로 찍기', true);
      this.photoBtn(true);
    }
    this.loop(el);
  },
  // 네모 칸 부분만 잘라 크게 키워서도 읽어 봄 (작거나 화면 확대 중인 바코드)
  crop(el, big) {
    const vw = el.videoWidth, vh = el.videoHeight, cw = el.clientWidth, ch = el.clientHeight;
    if (!vw || !cw) return null;
    const sc = Math.max(cw / vw, ch / vh) * (this.dz || 1);
    const w = Math.min(vw, (big ? 420 : 300) / sc), h = Math.min(vh, (big ? 240 : 170) / sc);
    const k = Math.max(1, Math.min(3, 900 / w));            // 작으면 키워서
    const c = this.canvas || (this.canvas = document.createElement('canvas'));
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.drawImage(el, (vw - w) / 2, (vh - h) / 2, w, h, 0, 0, c.width, c.height);
    return c;
  },
  loop(el) {
    const tick = async () => {
      if (this.el !== el) return;
      try {
        if (el.readyState >= 2) {
          this.tick += 1;
          const m = this.tick % 3;
          const src = m === 0 ? el : (this.crop(el, m === 2) || el);
          let codes = [];
          try { codes = this.det ? await withTO(this.det.detect(src), 2500) : []; } catch (e) {
            if (e && e.message === 'timeout') { this.detTO += 1; if (this.diag) this.diag.detTo = this.detTO; this.det = null; await this.detector(); }
          }
          if (this.el !== el) return;
          this.take(codes);
          const now = Date.now();
          // 바코드가 2.5초 넘게 안 보이면 네모 칸 안의 'ISBN …' 글자도 읽어 봄 (바코드 없는 책)
          if (!this.ocrOff && !this.ocrBusy && !this.focusing && now - this.codeAt > 2500 && now - this.ocrAt > 700) this.ocrTry(el);
          // 1초마다 선명도와 (폰이 알려 주면) 렌즈 초점 거리를 기록 → 점검용
          if (this.tick % 9 === 0 && !this.focusing) {
            const sh = this.sharp();
            this.bestSharp = Math.max(this.bestSharp || 0, sh);
            const d = this.diag;
            if (d) { d.s.push([Math.round((now - this.startAt) / 1000), Math.round(sh * 10) / 10, this.fdNow()]); if (d.s.length > 40) d.s.shift(); }
          }
          if (now - this.idleAt > 6000) {
            this.idleAt = now; this.idleN += 1;
            if (this.ocrOff && this.ocrN > 0) this.msg('글자 읽기가 멈췄어요 · 폰 카메라로 찍기를 써 주세요', true);
            else if (this.ocrCand) this.msg('ISBN ' + this.ocrCand + ' 확인 중 · 맞으면 노란 버튼', true);
            else if (this.ocrN > 0) this.msg('바코드·ISBN 숫자 찾는 중 (' + this.ocrN + ')', true);
            else this.msg('바코드가 안 보여요 · 폰을 20cm쯤 떼 보세요', true);
            if (this.idleN >= 2) this.photoBtn(true);           // 12초 넘게 못 읽으면 다른 방법도 보여 줌
            if (this.diag) { this.diag.idle = this.idleN; this.diagSave(); }
          }
        }
      } catch (e) { /* 한 번 실패는 무시 */ }
      if (this.el === el) this.timer = setTimeout(tick, 110);
    };
    tick();
  },
  // 우리 색인에 있는 ISBN은 한 번만 읽혀도 받아들이고, 처음 보는 번호는 두 번 연달아 읽혀야 받아들임
  // 우리 색인에 있는 ISBN은 한 번만 읽혀도 받아들이고, 처음 보는 번호는 두 번 연달아 읽혀야 받아들임
  // ISBN이 아닌 상품 바코드(미국 옛 판본의 UPC 등)는 ISBN이 안 보일 때만, 잠깐(약 0.6초) 계속 보이면 받아들임 → 한 번 골라 주면 기억
  take(codes) {
    const now = Date.now();
    if (codes && codes.length) { this.idleAt = now; this.idleN = 0; this.codeAt = now; if (this.diag) this.diag.seen += 1; }
    const list = (codes || []).map((c) => {
      const raw = String(c.rawValue || '').trim(), fmt = String(c.format || '');
      return { raw, fmt, ib: isbnIn(raw), pc: prodCode(raw, fmt) };
    }).sort((a, b) => !!b.ib - !!a.ib);                 // ISBN을 먼저
    for (const x of list) {
      const { raw, fmt, ib, pc } = x;
      if (!ib && this.diag && raw) { const k = (fmt || '?') + ':' + raw.slice(0, 20); this.diag.oth = this.diag.oth || {}; this.diag.oth[k] = (this.diag.oth[k] || 0) + 1; }
      if (ib) {
        this.isbnAt = now;
        const v = ib, known = !!(ISB[v] || (typeof ISM !== 'undefined' && ISM[v]) || (this.known && this.known(v)));
        if (!this.cand || this.cand.v !== v || now - this.cand.t > 1500) this.cand = { v, n: 0, t: now };
        this.cand.n += 1; this.cand.t = now;
        if (this.cand.n < (known ? 1 : 2)) { this.flash('seen'); this.msg('바코드가 보여요 · 그대로 잠깐만…'); return false; }
        return this.accept(v, now);
      }
      if (!raw) continue;
      this.flash('seen');
      if (pc) {
        const known = !!(ISB[pc] || (this.known && this.known(pc)));      // 색인에 있는 번호(도서관 목록의 978 아닌 번호 등)이거나 가족이 기억한 번호
        if (!this.cand || this.cand.v !== pc || now - this.cand.t > 1500) this.cand = { v: pc, n: 0, t: now };
        this.cand.n += 1; this.cand.t = now;
        const isbnNear = this.isbnAt && now - this.isbnAt < 1500;
        if (!known && (this.cand.n < 5 || isbnNear)) { this.msg('상품 바코드예요 · 978로 시작하는 ISBN을 비춰 주세요'); return false; }
        return this.accept(pc, now);
      }
      try { localStorage.setItem('jamsu.lastlabel', fmt + ':' + raw); } catch (e) { /* 무시 */ }
      this.msg('책 바코드가 아니에요 · 978로 시작하는 ISBN을 찍어 주세요');
    }
    return false;
  },
  accept(v, now, how) {
    const fresh = v !== this.last || now - this.lastAt > 2500;
    this.last = v; this.lastAt = now;                 // 같은 책이 화면에 계속 있으면 다시 띄우지 않음
    if (fresh && this.onCode) this.got(v, how || 'live');
    return true;
  },
  // 네모 칸 둘레(조금 넓게)를 잘라 글자 읽기. 손질 방법 3가지 + 더 넓게 1가지를 번갈아 씀
  // 엔진이 멈추면(9초, 처음 준비는 60초) 버리고 새로 준비 · 잠깐 실패하면 쉬었다 다시 · 4번 연달아 실패할 때만 그만
  async ocrTry(el) {
    const sid = this.sid;
    this.ocrBusy = true; this.ocrAt = Date.now();
    const t0 = Date.now(), k = this.ocrN++ % 5, d = this.diag;
    const z = d ? (d.ocr || (d.ocr = { n: 0, hit: 0, ms: 0 })) : null;
    try {
      const vw = el.videoWidth, vh = el.videoHeight, cw = el.clientWidth, ch = el.clientHeight;
      if (!vw || !cw) return;
      const sc = Math.max(cw / vw, ch / vh) * (this.dz || 1);
      // 0·2: 네모 가운데 띠만 2.5배 (작은 글자에 가장 잘 맞음, 2는 흰 글자용 뒤집기) · 1: 네모 전체 · 3: 1.6배 · 4: 넓게
      const wide = k === 4, strip = k === 0 || k === 2;
      const w = Math.min(vw, (wide ? 480 : strip ? 320 : 340) / sc), h = Math.min(vh, (wide ? 280 : strip ? 90 : 200) / sc);
      const gr = grayOf(el, (vw - w) / 2, (vh - h) / 2, w, h, 1400);
      if (!gr) return;
      const first = !Ocr.w;
      if (first && !this.ocrSaid) { this.ocrSaid = true; this.msg('ISBN 숫자 글자도 읽는 중…', true); }
      const s0 = Math.min(1, 1000 / gr.w);
      const o = strip ? ocrPrep(gr.g, gr.w, gr.h, Math.min(2.5, 1600 / gr.w), false, k === 2)
        : k === 3 ? ocrPrep(gr.g, gr.w, gr.h, Math.min(2, s0 * 1.6), false) : ocrPrep(gr.g, gr.w, gr.h, s0, false);
      const txt = await withTO(Ocr.read(grayCanvas(o)), first ? (this.ocrTO1 || 60000) : (this.ocrTO || 9000));
      if (sid !== this.sid || this.el !== el) return;
      this.ocrFail = 0;
      const hits = isbnFromText(txt);
      if (z) { z.n += 1; z.ms = Date.now() - t0; if (hits.length) z.hit += 1; z.last = String(txt).replace(/[^0-9X-]+/g, ' ').trim().slice(0, 40); }
      this.ocrHit(hits, 'ocr');
      this.label();
    } catch (e) {
      if (sid !== this.sid || this.el !== el) return;    // 이미 닫힌 화면의 글자 읽기 → 무시
      const m = String((e && e.message) || e);
      this.ocrFail = (this.ocrFail || 0) + 1;
      if (z) { z.err = (z.err || 0) + 1; z.lastErr = m.slice(0, 60); if (m === 'timeout') z.to = (z.to || 0) + 1; }
      if (m === 'timeout' || !Ocr.w) Ocr.stop();         // 멈추거나 준비 못 한 엔진은 버리고 다음에 새로
      if (this.ocrFail >= 4) {
        this.ocrOff = true;
        this.msg('글자 읽기가 멈췄어요 · 폰 카메라로 찍기를 써 주세요', true);
        this.photoBtn(true);
      } else this.ocrAt = Date.now() + 1500 * this.ocrFail;   // 잠깐 쉬었다 다시
    } finally {
      if (sid === this.sid) { this.ocrBusy = false; this.ocrAt = Math.max(this.ocrAt, Date.now()); }
    }
  },
  // 글자에서 찾은 ISBN: 글자 읽기는 숫자 두세 개를 함께 잘못 읽어 검사 숫자까지 맞아떨어지는 일이 드물게 있음
  // → 같은 번호가 두 번 읽히거나(손질 방법이 달라도 · 30초 안), 우리 색인·가족이 기억한 번호면 받아들임
  ocrHit(hits, how) {
    const now = Date.now();
    if (!this.ocrVotes || now - this.ocrVoteAt > 30000) this.ocrVotes = {};
    if (hits.length) this.ocrVoteAt = now;
    const seen = {};
    hits.forEach((x) => { if (seen[x.isbn]) return; seen[x.isbn] = 1; this.ocrVotes[x.isbn] = (this.ocrVotes[x.isbn] || 0) + (x.sure ? 1 : 0.5); });
    const best = Object.entries(this.ocrVotes).sort((a, b) => b[1] - a[1])[0];
    if (best && (best[1] >= 2 || (best[1] >= 1 && isbnKnown(best[0], this)))) { this.ocrVotes = {}; this.candBtn(''); return this.accept(best[0], now, how); }
    if (hits.length) { this.flash('seen'); this.msg('ISBN ' + best[0] + ' 확인 중…', true); }
    this.candBtn(best ? best[0] : '');
    if (best && this.diag && this.diag.ocr) this.diag.ocr.cand = best[0];
    return false;
  },
  // 글자로 한 번 읽힌 번호 → 누르면 바로 찾기 (결과 화면에 '책이 맞는지 확인해 주세요'가 같이 나옴)
  candBtn(v) {
    const a = this.area;
    this.ocrCand = v || '';
    let b = this.cbtn;
    if (!v) { if (b) b.style.display = 'none'; return; }
    if (!a || !a.appendChild) return;
    if (!b || !b.isConnected) {
      b = this.cbtn = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'position:absolute;left:50%;bottom:100px;transform:translateX(-50%);z-index:4;height:44px;padding:0 18px;border:none;border-radius:22px;background:#FACC15;color:#1F2937;font-family:inherit;font-size:15px;font-weight:700;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer';
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const c = this.ocrCand; if (!c) return;
        if (this.diag && this.diag.ocr) this.diag.ocr.tap = (this.diag.ocr.tap || 0) + 1;
        this.ocrVotes = {}; this.candBtn('');
        this.last = ''; this.accept(c, Date.now(), 'ocr?');
      });
      a.appendChild(b);
    }
    b.textContent = '읽은 번호로 찾기 · ' + v;
    b.style.display = 'block';
  },
  // ISBN을 받아들임 (화면에서 읽었든 사진에서 읽었든)
  got(v, how) {
    this.seenAt = 1;
    this.flash('ok');
    this.photoBtn(false); this.candBtn('');
    try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) { /* 무시 */ }
    this.curMsg = '';
    const d = this.diag;
    if (d) { d.reads += 1; if (!d.first) d.first = Math.round((Date.now() - this.startAt) / 100) / 10; d.how = (d.how || '') + (how === 'photo' ? 'P' : how === 'ocr' ? 'T' : how === 'photo-ocr' ? 'Q' : how === 'ocr?' ? 'U' : 'L'); this.diagSave(); }
    if (this.onCode) this.onCode(v, how);
  },
  // 화면의 한 점(네모 칸 영역 기준) → 카메라 영상 위 좌표
  geo() {
    const el = this.el, vw = el.videoWidth, vh = el.videoHeight, cw = el.clientWidth || vw, ch = el.clientHeight || vh;
    return { vw, vh, s: Math.max(cw / vw, ch / vh) * (this.dz || 1) };
  },
  point(ev) {
    const a = this.area;
    if (!ev || !a || !a.getBoundingClientRect) return { dx: 0, dy: 0, cx: null, cy: null };
    const rc = a.getBoundingClientRect();
    if (!(rc.width > 0) || ev.clientX == null) return { dx: 0, dy: 0, cx: null, cy: null };
    const cx = ev.clientX - rc.left, cy = ev.clientY - rc.top;
    return { dx: cx - rc.width / 2, dy: cy - rc.height / 2, cx, cy };
  },
  toVideo(pt) {
    const g = this.geo(), x = g.vw / 2 + ((pt && pt.dx) || 0) / g.s, y = g.vh / 2 + ((pt && pt.dy) || 0) / g.s;
    const c = (v) => Math.max(0, Math.min(1, v));
    return { x: Math.round(c(x / g.vw) * 1000) / 1000, y: Math.round(c(y / g.vh) * 1000) / 1000, px: x, py: y };
  },
  // 선명도: 누른 곳(없으면 가운데) 둘레를 작게 잘라 밝기 차이(경계)가 얼마나 뚜렷한지 — 흐리면 작고 또렷하면 큼
  sharp(pt) {
    const el = this.el;
    if (!el || !el.videoWidth) return 0;
    const g = this.geo(), v = this.toVideo(pt);
    const w = Math.min(g.vw, 240 / g.s), h = Math.min(g.vh, 120 / g.s);
    const x0 = Math.max(0, Math.min(g.vw - w, v.px - w / 2)), y0 = Math.max(0, Math.min(g.vh - h, v.py - h / 2));
    const c = this.sc || (this.sc = document.createElement('canvas'));
    c.width = 160; c.height = 80;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(el, x0, y0, w, h, 0, 0, 160, 80);
    const d = ctx.getImageData(0, 0, 160, 80).data;
    let sum = 0;
    for (let y = 1; y < 79; y += 2) {
      for (let x = 1; x < 159; x += 1) {
        const i = (y * 160 + x) * 4, l = d[i] + d[i + 1] + d[i + 2];
        const r = d[i + 4] + d[i + 5] + d[i + 6], dn = d[i + 640] + d[i + 641] + d[i + 642];
        sum += Math.abs(r - l) + Math.abs(dn - l);
      }
    }
    return sum / (78 * 40);
  },
  // 렌즈가 지금 맞춘 거리(m) — 폰이 알려 주는 경우만
  fdNow() {
    try { const s = this.track.getSettings(); return typeof s.focusDistance === 'number' ? Math.round(s.focusDistance * 1000) / 1000 : null; } catch (e) { return null; }
  },
  wait(ms) { return new Promise((r) => setTimeout(r, ms)); },
  // ms 동안 선명도를 몇 번 재서 가장 좋은 값
  async peak(pt, ms) {
    let m = 0; const end = Date.now() + ms;
    do { await this.wait(150); m = Math.max(m, this.sharp(pt)); } while (Date.now() < end);
    return m;
  },
  // 좋아졌나: 25% 넘게 또렷해졌거나, 이 화면에서 본 가장 또렷한 정도에 가까우면
  better(before, after) { return after >= before * 1.25 + 0.5 || (this.bestSharp > 0 && after >= this.bestSharp * 0.85); },
  canSweep() {
    const fd = this.caps.focusDistance, fm = this.caps.focusMode || [];
    return !!(this.track && fd && fd.max > fd.min && fm.includes('manual') && this.hasAF(this.caps));
  },
  // 초점 거리를 가까운 데서 먼 데까지 바꿔 보며 가장 선명한 거리를 찾음 (폰 자동초점이 크롬에서 말을 안 들을 때)
  // 더 나아지지 않으면 고정하지 않고 자동초점으로 돌려놓음
  async sweep(pt, base) {
    const t = this.track, fd = this.caps.focusDistance, fm = this.caps.focusMode || [];
    if (!this.canSweep()) return false;
    if (base == null) base = this.sharp(pt);
    this.focusing = true; this.label();
    this.msg('초점 맞추는 중 · 폰을 움직이지 마세요', true);
    const lo = Math.max(fd.min, 0.08), hi = Math.min(fd.max, 1.2);
    const ds = [];
    for (let k = 0; k < 9; k++) ds.push(lo * Math.pow(hi / lo, k / 8));        // 8cm ~ 1.2m (가까운 쪽을 촘촘히)
    let best = null; const log = [];
    for (const v of ds) {
      if (this.track !== t) { this.focusing = false; return false; }
      try { await t.applyConstraints({ advanced: [{ focusMode: 'manual', focusDistance: v }] }); } catch (e) { this.focusing = false; this.label(); return false; }
      await this.wait(220);
      const sh = (this.sharp(pt) + this.sharp(pt)) / 2;
      log.push([Math.round(v * 100), Math.round(sh * 10) / 10]);
      if (!best || sh > best.sh) best = { v, sh };
    }
    this.focusing = false; this.idleAt = Date.now();
    const mid = log.map((x) => x[1]).sort((a, b) => a - b)[Math.floor(log.length / 2)];
    if (best.sh >= base * 1.2 + 0.5 && best.sh >= mid * 1.5) {
      try { await t.applyConstraints({ advanced: [{ focusMode: 'manual', focusDistance: best.v }] }); } catch (e) { /* 그대로 */ }
      this.fixedAt = best.v;
      // 고정은 잠깐만 (거리가 바뀌면 다시 흐려지니까) → 20초 뒤 자동초점으로
      clearTimeout(this.lockT);
      this.lockT = setTimeout(() => { if (this.track === t && this.fixedAt) { this.fixedAt = 0; this.label(); if (fm.includes('continuous')) t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {}); } }, 20000);
    } else if (fm.includes('continuous')) {
      try { await t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (e) { /* 그대로 */ }
    }
    this.label();
    return { v: best.v, sh: this.fixedAt ? best.sh : base, log, fixed: !!this.fixedAt };
  },
  // 누른 자리 표시 (폰 카메라 앱처럼 네모가 뜨고, 초점이 맞으면 초록 · 안 바뀌면 주황)
  ringShow(pt, kind) {
    const a = this.area;
    if (!a || !a.appendChild || !pt || pt.cx == null) return;
    let r = this.ring;
    if (!r || !r.isConnected) {
      r = this.ring = document.createElement('div');
      r.style.cssText = 'position:absolute;width:72px;height:72px;margin:-36px 0 0 -36px;border:2px solid #FFFFFF;border-radius:12px;pointer-events:none;transition:border-color .15s, transform .3s;z-index:3;box-shadow:0 0 0 1px rgba(0,0,0,.35)';
      a.appendChild(r);
    }
    r.style.left = pt.cx + 'px'; r.style.top = pt.cy + 'px'; r.style.display = 'block';
    r.style.borderColor = kind === 'ok' ? '#22C55E' : kind === 'bad' ? '#F59E0B' : '#FFFFFF';
    r.style.transform = kind === 'wait' ? 'scale(1.3)' : 'scale(1)';
    clearTimeout(this.ringT);
    if (kind !== 'wait') this.ringT = setTimeout(() => { if (this.ring) this.ring.style.display = 'none'; }, kind === 'ok' ? 1500 : 3000);
  },
  // 화면 톡 → ① 누른 자리에 초점 ② 그래도 그대로면 초점 거리 훑기 ③ 결과를 네모 색과 글로 알려 줌
  async refocus(ev) {
    if (!this.track || !this.el || this.busyFocus || this.focusing || Date.now() - this.pinchAt < 600) return;
    this.busyFocus = true;
    const t = this.track, fm = this.caps.focusMode || [], pt = this.point(ev), v = this.toVideo(pt);
    clearTimeout(this.lockT); this.fixedAt = 0;
    // 초점이 고정된 카메라: 눌러도 바뀌는 게 없다고 바로 알려 줌
    if (!this.hasAF(this.caps)) {
      this.ringShow(pt, 'bad');
      this.msg('초점이 고정된 카메라예요 · 흐리면 폰 카메라로 찍기', true);
      this.photoBtn(true);
      if (this.diag) { this.diag.taps.push({ t: Math.round((Date.now() - this.startAt) / 1000), how: 'fixed' }); if (this.diag.taps.length > 12) this.diag.taps.shift(); this.diagSave(1500); }
      this.busyFocus = false; this.idleAt = Date.now();
      return;
    }
    this.ringShow(pt, 'wait');
    const before = this.sharp(pt);
    const rec = { t: Math.round((Date.now() - this.startAt) / 1000), x: v.x, y: v.y, b: Math.round(before * 10) / 10, fd0: this.fdNow(), how: '' };
    let after = before;
    try {
      if (fm.includes('single-shot') || fm.includes('continuous')) {
        this.msg('초점 맞추는 중…', true);
        try {
          await t.applyConstraints({ advanced: [{ focusMode: fm.includes('single-shot') ? 'single-shot' : 'continuous', pointsOfInterest: [{ x: v.x, y: v.y }] }] });
          rec.how += 'P';
        } catch (e) { rec.e = String((e && e.name) || e).slice(0, 40); }
        after = await this.peak(pt, 1200);
        rec.fd1 = this.fdNow();
        // 한 번 맞춘 뒤에는 그 자리를 기준으로 계속 자동초점
        if (fm.includes('continuous') && fm.includes('single-shot')) t.applyConstraints({ advanced: [{ focusMode: 'continuous', pointsOfInterest: [{ x: v.x, y: v.y }] }] }).catch(() => {});
      }
      if (!this.better(before, after) && this.canSweep()) {
        const r = await this.sweep(pt, before);
        rec.how += 'S';
        if (r) { after = Math.max(after, r.sh); rec.sw = r.log; rec.fix = r.fixed ? Math.round(r.v * 100) : 0; }
      } else if (!fm.length) {
        // 초점 방식을 하나도 안 알려 주는 폰: 카메라를 껐다 켜면 처음에 한 번 초점을 잡음
        rec.how += 'R';
        const dev = this.cams[this.camIdx] ? this.cams[this.camIdx].deviceId : (t.getSettings().deviceId || '');
        await this.start(this.el, dev);
        after = await this.peak(pt, 1500);
      }
    } catch (e) { rec.e2 = String((e && e.message) || e).slice(0, 60); }
    const good = this.better(before, after);
    rec.a = Math.round(after * 10) / 10; rec.ok = good;
    this.bestSharp = Math.max(this.bestSharp || 0, after);
    this.ringShow(pt, good ? 'ok' : 'bad');
    const nums = ' (선명도 ' + Math.round(before) + '→' + Math.round(after) + ')';
    if (good) this.msg('초점 맞음 · 그대로 들고 있어 주세요', true);
    else {
      this.msg('초점이 안 잡혀요 · 20cm쯤 떼고 다시 톡', true);
      this.photoBtn(true);
    }
    if (this.diag) { this.diag.taps.push(rec); if (this.diag.taps.length > 12) this.diag.taps.shift(); this.diagSave(1500); }
    this.busyFocus = false;
    this.idleAt = Date.now();
    this.label();
  },
  // ---- 폰 카메라로 찍기: 폰 기본 카메라 앱(초점·접사 자동)으로 한 장 찍으면 그 사진에서 바코드를 읽음
  photoBtn(show) {
    const a = this.area;
    if (!a || !a.appendChild) return;
    let b = this.pbtn;
    if (!b || !b.isConnected) {
      if (!show) return;
      b = this.pbtn = document.createElement('button');
      b.type = 'button';
      b.textContent = '폰 카메라로 찍기';
      b.style.cssText = 'position:absolute;left:50%;bottom:48px;transform:translateX(-50%);z-index:4;height:44px;padding:0 20px;border:none;border-radius:22px;background:#0CA678;color:#FFFFFF;font-family:inherit;font-size:15px;font-weight:700;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer';
      b.addEventListener('click', (e) => { e.stopPropagation(); this.pick(); });
      a.appendChild(b);
    }
    b.style.display = show ? 'block' : 'none';
  },
  pick() {
    let i = this.finput;
    if (!i) {
      i = this.finput = document.createElement('input');
      i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', 'environment'); i.style.display = 'none';
      i.addEventListener('change', () => { const f = i.files && i.files[0]; if (f) this.fromPhoto(f); });
      document.body.appendChild(i);
    }
    i.value = '';
    if (this.diag) this.diag.po = (this.diag.po || 0) + 1;
    this.msg('바코드를 가운데에 크게 두고 찍어 주세요', true);
    i.click();
  },
  async fromPhoto(file) {
    const t0 = Date.now(), rec = { kb: Math.round((file.size || 0) / 1024), w: 0, h: 0, got: '', ms: 0 };
    this.msg('사진 읽는 중…', true);
    try {
      const det = await this.detector();
      const bmp = await createImageBitmap(file);
      rec.w = bmp.width; rec.h = bmp.height;
      const f = await this.readImage(det, bmp);
      rec.got = f.isbn || (f.other ? 'x' : ''); rec.ms = Date.now() - t0;
      if (f.isbn) { this.last = f.isbn; this.lastAt = Date.now(); this.got(f.isbn, 'photo'); }
      else if (f.prod) { this.last = f.prod; this.lastAt = Date.now(); this.got(f.prod, 'photo'); }
      else if (await this.photoText(bmp, rec)) { /* 글자에서 ISBN을 찾음 */ }
      else if (f.other) this.msg('책 ISBN이 아닌 바코드예요 · 다시 찍어 주세요', true);
      else this.msg('사진에서 못 찾았어요 · 바코드나 ISBN을 크게 찍어 주세요', true);
      try { bmp.close(); } catch (e) { /* 무시 */ }
    } catch (e) {
      rec.err = String((e && e.message) || e).slice(0, 80);
      this.msg('사진을 읽지 못했어요 · 다시 찍어 주세요', true);
    }
    if (this.diag) { (this.diag.ph || (this.diag.ph = [])).push(rec); this.diagSave(800); }
  },
  // 사진에 바코드가 없을 때: 'ISBN 978-…' 글자를 찾아봄 (전체 → 가운데)
  async photoText(bmp, rec) {
    this.msg('ISBN 숫자 글자 찾는 중…', true);
    const W = bmp.width, H = bmp.height;
    const tries = [[0, 0, W, H, false], [W * 0.2, H * 0.2, W * 0.6, H * 0.6, false], [0, 0, W, H, false, true], [W * 0.1, H * 0.35, W * 0.8, H * 0.3, false], [0, 0, W, H, true]];
    const votes = {};
    for (const [x, y, w, h, bin, inv] of tries) {
      try {
        const gr = grayOf(bmp, x, y, w, h, 1600);
        if (!gr) return false;
        const txt = await Ocr.read(grayCanvas(ocrPrep(gr.g, gr.w, gr.h, 1, bin, inv)));
        const seen = {};
        isbnFromText(txt).forEach((z) => { if (!seen[z.isbn]) { seen[z.isbn] = 1; votes[z.isbn] = (votes[z.isbn] || 0) + (z.sure ? 1 : 0.5); } });
        const top = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
        if (top && (top[1] >= 2 || isbnKnown(top[0], this))) break;
      } catch (e) { rec.ocrErr = String((e && e.message) || e).slice(0, 60); break; }
    }
    const top = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
    if (!top) return false;
    const sure = top[1] >= 2 || isbnKnown(top[0], this);
    rec.got = sure ? 'ocr' : 'ocr?';
    this.last = top[0]; this.lastAt = Date.now(); this.got(top[0], sure ? 'photo-ocr' : 'ocr?');
    return true;
  },
  // 사진 전체 → 크기 줄여서 → 가운데만 잘라 키워서 차례로 읽어 봄
  async readImage(det, bmp) {
    const W = bmp.width, H = bmp.height;
    let other = '', prod = '';
    const look = async (src) => {
      let codes = [];
      try { codes = await det.detect(src); } catch (e) { codes = []; }
      for (const k of codes || []) {
        const raw = String(k.rawValue || '').trim(), v = isbnIn(raw);
        if (v) return v;
        if (raw && !other) other = raw;
        if (!prod) prod = prodCode(raw, String(k.format || ''));
      }
      return '';
    };
    let v = await look(bmp);
    if (v) return { isbn: v };
    const c = document.createElement('canvas'), g = c.getContext && c.getContext('2d');
    if (!g) return { other, prod };
    for (const f of [1, 0.6, 0.35]) {
      const sw = W * f, sh = H * f, k = 1600 / Math.max(sw, sh);
      c.width = Math.round(sw * k); c.height = Math.round(sh * k);
      g.drawImage(bmp, (W - sw) / 2, (H - sh) / 2, sw, sh, 0, 0, c.width, c.height);
      v = await look(c);
      if (v) return { isbn: v };
    }
    return { other, prod };
  },
  // ---- 점검 기록: 이 폰 카메라가 크롬에 무엇을 허락하는지, 톡 했을 때 실제로 선명해졌는지 (가족 구글 시트 '설정'에 한 줄)
  diagInit() {
    const t = this.track, el = this.el;
    if (!t || !el) return;
    const st = (t.getSettings && t.getSettings()) || {}, c = this.caps || {};
    const pick = (o, ks) => { const r = {}; ks.forEach((k) => { if (o[k] !== undefined) r[k] = o[k]; }); return r; };
    let sup = {}; try { sup = navigator.mediaDevices.getSupportedConstraints() || {}; } catch (e) { /* 무시 */ }
    this.diag = {
      v: typeof APP_BUILD !== 'undefined' ? APP_BUILD : '', at: new Date().toISOString(), ua: navigator.userAgent,
      cams: this.cams.map((d) => d.label), cam: (this.cams[this.camIdx] || {}).label || '',
      caps: pick(c, ['focusMode', 'focusDistance', 'zoom', 'width', 'height', 'frameRate', 'exposureMode', 'torch']),
      set: pick(st, ['width', 'height', 'zoom', 'focusMode', 'focusDistance', 'frameRate', 'resizeMode']),
      poi: !!sup.pointsOfInterest, probe: this.probe || [], hwz: this.hwz, zoom: this.zoom, dz: Math.round(this.dz * 100) / 100,
      view: [el.clientWidth, el.clientHeight, el.videoWidth, el.videoHeight], s: [], taps: [], reads: 0, seen: 0,
      hist: (() => { try { return JSON.parse(localStorage.getItem('jamsu.scanhist') || '[]'); } catch (e) { return []; } })(),
    };
    this.diagSave(5000);
  },
  diagSave(ms) {
    if (!this.diag || !this.onDiag) return;
    clearTimeout(this.diagT);
    const d = this.diag;
    this.diagT = setTimeout(() => { try { this.onDiag(JSON.stringify(d)); } catch (e) { /* 기록 실패는 무시 */ } }, ms == null ? 4000 : ms);
  },
  stop() {
    clearTimeout(this.timer); clearTimeout(this.flashT); clearTimeout(this.lockT); clearTimeout(this.ringT);
    if (this.diag) {      // 이 화면 요약을 남겨 다음 점검 기록에 붙임 (최근 6개)
      const d = this.diag, o = d.ocr || {};
      try {
        const h = JSON.parse(localStorage.getItem('jamsu.scanhist') || '[]');
        h.push({ at: d.at, sec: Math.round((Date.now() - this.startAt) / 1000), reads: d.reads, how: d.how || '', seen: d.seen, idle: d.idle || 0,
          ocr: [o.n || 0, o.hit || 0, o.to || 0, o.err || 0, o.tap || 0], cand: o.cand || '', last: o.last || '', err: o.lastErr || '', off: !!this.ocrOff, detTo: d.detTo || 0 });
        localStorage.setItem('jamsu.scanhist', JSON.stringify(h.slice(-6)));
      } catch (e) { /* 무시 */ }
    }
    if (this.diag && this.onDiag && this.diagT) { clearTimeout(this.diagT); try { this.onDiag(JSON.stringify(this.diag)); } catch (e) { /* 무시 */ } }
    this.diagT = null;
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    if (this.el) { try { this.el.srcObject = null; this.el.style.transform = ''; } catch (e) { /* 무시 */ } }
    if (this.area && this.onTs) {
      this.area.removeEventListener('touchstart', this.onTs); this.area.removeEventListener('touchmove', this.onTm);
      this.area.removeEventListener('touchend', this.onTe); this.area.removeEventListener('touchcancel', this.onTe);
    }
    if (this.onVis) { document.removeEventListener('visibilitychange', this.onVis); this.onVis = null; }
    Ocr.stop(); this.ocrBusy = false;
    if (this.ring && this.ring.remove) this.ring.remove();
    if (this.pbtn && this.pbtn.remove) this.pbtn.remove();
    if (this.cbtn && this.cbtn.remove) this.cbtn.remove();
    this.ring = null; this.pbtn = null; this.cbtn = null; this.ocrCand = '';
    this.onTs = null; this.area = null; this.box = null; this.zlabel = null; this.fixedAt = 0;
    this.stream = null; this.track = null; this.el = null; this.cand = null; this.busyFocus = false;
  },
};

// ISBN → 책 정보 (국내 ISBN은 국립중앙도서관 → 구글 북스, 외국 ISBN은 그 반대) → 잠수네 목록에서 같은 책 찾기
const ISBN_KEY = 'jamsu.isbn.v2';
function isbnCache() { try { localStorage.removeItem('jamsu.isbn.v1'); return JSON.parse(localStorage.getItem(ISBN_KEY) || '{}'); } catch (e) { return {}; } }
const HANGUL = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
async function googleBooks(isbn) {
  const r = await fetch('https://www.googleapis.com/books/v1/volumes?q=isbn:' + isbn);
  if (!r.ok) throw new Error('책 정보 서버 응답 ' + r.status);
  const j = await r.json();
  const it = j.items && j.items[0] && j.items[0].volumeInfo;
  if (!it || !it.title) return null;
  const t = it.title;
  return { t, sub: it.subtitle || '', a: (it.authors || []).join(', '), pg: it.pageCount || 0, pub: it.publisher || '',
    lang: it.language === 'ko' || HANGUL.test(t) ? 'ko' : 'en' };
}
// 구글 북스에 없는 외국 책: Open Library (인증키 없이 공개)
async function openLibrary(isbn) {
  const r = await fetch('https://openlibrary.org/api/books?bibkeys=ISBN:' + isbn + '&format=json&jscmd=data');
  if (!r.ok) throw new Error('책 정보 서버 응답 ' + r.status);
  const it = (await r.json())['ISBN:' + isbn];
  if (!it || !it.title) return null;
  return { t: it.title, sub: it.subtitle || '', a: (it.authors || []).map((x) => x.name).join(', '), pg: it.number_of_pages || 0,
    pub: ((it.publishers || [])[0] || {}).name || '', lang: HANGUL.test(it.title) ? 'ko' : 'en' };
}
// Open Library 판 기록 (12/20): 구글 북스에는 없는 '시리즈 표기'가 있음
//  예: 9780394839103 → series 'Bright and Early Books for Beginning Beginners BE#23' · 9780375810398 → 'A bright and early book -- BE25'
//  이게 있어야 잠수네의 여러 줄(Berenstain Bears: Bright and Early · First Time Book · 리더스북 …) 중 맞는 줄을 고름
function byNames(by) {
  return String(by || '').split(/\s*;\s*/)[0].replace(/^\s*(?:written\s+)?by\s+/i, '').replace(/\s+writing\s+as\s+/gi, ', ')
    .replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/[.\s]+$/, '').trim();
}
async function olEdition(isbn) {
  const r = await fetch('https://openlibrary.org/isbn/' + isbn + '.json');
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('책 정보 서버 응답 ' + r.status);
  const j = await r.json();
  if (!j || !j.title) return null;
  let t = String(j.title).trim(), sub = j.subtitle ? String(j.subtitle).trim() : '';
  // 'THE SPOOKY OLD TREE' + 부제 'The Berenstain Bears and' 처럼 앞뒤가 바뀌어 들어온 것 → 이어 붙임
  const caps = (x) => (x === x.toUpperCase() && /[A-Z]{3}/.test(x) ? x.toLowerCase().replace(/(^|\s)([a-z])/g, (m, a, b) => a + b.toUpperCase()) : x);
  t = caps(t);
  if (sub && /\b(?:and|the|of|in|on|a|an|to|with|for|meets?)$/i.test(sub)) {
    // 'The Berenstain Bears and' + 'The Spooky Old Tree' → 'The Berenstain Bears and the Spooky Old Tree' (구글 제목과 같게)
    t = (sub + ' ' + t).replace(/(\s)(A|An|The|And|Of|In|On|To|With|For|At|By)(?=\s)/g, (m, a, w) => a + w.toLowerCase());
    sub = '';
  }
  const by = String(j.by_statement || '');
  return { t, sub, a: byNames(by), by, pg: j.number_of_pages || 0, pub: (j.publishers || []).map(String).join(', '),
    sr: (j.series || []).map(String).find((x) => x.trim()) || '', src: 'ol', lang: HANGUL.test(t) ? 'ko' : 'en' };
}
// 우리 저장소(구글 시트)가 대신 물어봄: 알라딘(원서 · 시리즈 이름) · 구글 북스(키) · 국립중앙도서관 (인증키는 시트 쪽에만 있음)
//  구글 북스를 앱에서 키 없이 바로 묻는 건 2026년 말부터 거의 다 막힘(하루 한도 0) → 시트 쪽이 먼저
// 마지막 책 정보 찾기에서 어디에 물었고 뭐라고 왔는지 (모르는 책 화면에 작게 보여 줌 → 어디서 막혔는지 바로 앎)
let LOOK = { isbn: '', steps: [], srv: null };
function lookNote(isbn) {
  if (!LOOK.isbn || LOOK.isbn !== isbn) return '';
  const r = LOOK.srv, parts = [];
  if (r && r.err) parts.push('시트에 못 물음 (' + r.err + ')');
  else if (r && !r.ver) parts.push('시트 코드가 예전 판 (새 Code.gs가 배포 안 된 듯)');
  else if (r) parts.push('시트 ' + r.ver + ' · 구글 키 ' + (r.keys && r.keys.google ? '있음' : '없음') + (r.tried && r.tried.length ? ' · ' + r.tried.join(', ') : '') + (r.error ? ' · ' + r.error : ''));
  LOOK.steps.forEach((x) => parts.push(x));
  return '책 정보 확인 (앱 ' + (typeof APP_BUILD !== 'undefined' ? APP_BUILD : '?') + '): ' + parts.join(' / ');
}
async function nlBooks(isbn, ask) {
  if (!ask) return null;
  let res;
  try { res = await ask(isbn); } catch (e) { LOOK.srv = { err: String((e && e.message) || e).slice(0, 60) }; throw e; }
  LOOK.srv = { ver: (res && res.ver) || '', keys: res && res.keys, tried: res && res.tried, error: res && res.error };
  const d = res && res.info;
  if (!d || !d.t) return null;
  const lat = String(d.t).replace(/[^A-Za-z]/g, '').length, han = (String(d.t).match(/[가-힣]/g) || []).length;
  return { t: d.t, sub: d.sub || '', a: d.a || '', pg: d.pg || 0, pub: d.pub || '', sr: d.sr || '', src: d.src || 'srv', lang: han > 0 && han * 2 >= lat ? 'ko' : 'en' };
}
// 국내판 상품명 정리: "노부영 세이펜 Skip through the Seasons (Paperback + QR)" → "Skip through the Seasons"
// 괄호 속 판 표기와 구글 북스에 섞여 오는 '*Custom HH*' 같은 별표 꼬리표도 뺌
function cleanTitle(t) { return String(t || '').replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>|【[^】]*】|\*[^*]{1,30}\*/g, ' ').replace(/\s+/g, ' ').trim(); }
function latinPart(t) {
  const c = cleanTitle(t);
  if (!HANGUL.test(c) || !/[A-Za-z]{3}/.test(c)) return '';
  return c.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s:\-·,/|]+|[\s:\-·,/|]+$/g, '').trim();
}
function keyList(arr) { return Array.from(new Set(arr.map(normT))).filter((k) => k.length >= 4 || (k.length >= 2 && HANGUL.test(k))); }
// 제목 열쇠 3단계: 1) 원래 제목 2) 괄호·한글 상품명 뺀 제목 3) 콜론 앞뒤 조각
function titleTiers(t, sub) {
  const raw = String(t || ''), c = cleanTitle(raw), lp = latinPart(raw);
  const t1 = Array.from(new Set(keyList([raw, raw.split(/[:(\[\/=·|]/)[0], c].concat(sub ? [raw + ' ' + sub] : []))
    .concat(altKeys(raw).concat(altKeys(c)).filter((k) => k.length >= 4))));
  const t2 = keyList([lp, latinPart(raw + (sub ? ' ' + sub : ''))].filter(Boolean)).filter((k) => !t1.includes(k));
  const t3 = keyList((lp || c).split(/\s*[:/=|]\s*/)).filter((k) => !t1.includes(k) && !t2.includes(k));
  return [t1, t2, t3];
}
// 저자: 역할 낱말(글·그림·옮김 등) 빼고 사람 이름만
const ROLE = /^(글|그림|글그림|그림글|지음|옮김|엮음|편저|편|저|역|원작|원저|저자|지은이|옮긴이|그린이|글쓴이|기획|감수|by|illustrated|illustrator|illustrations|written|retold|author|editor|ed|and|외)$/i;
const PEN = [['drseuss', 'theolesieg', 'rosettastone']];   // 같은 사람의 필명 (12/20: The Tooth Book · Would You Rather Be a Bullfrog?)
function authorNames(a) {
  const xs = String(a || '').split(/[,;/&]|\s외\s|\band\b/).map((x) => normT(x.replace(/[·:]/g, ' ').split(/\s+/).filter((w) => w && !ROLE.test(w.replace(/[.]/g, ''))).join(' ')))
    .filter((x) => x.length >= 2);
  PEN.forEach((g) => { if (xs.some((x) => g.some((n) => x.includes(n)))) g.forEach((n) => { if (!xs.includes(n)) xs.push(n); }); });
  return xs;
}
function authorRel(infoA, bookA) {
  const xs = authorNames(infoA), bn = authorNames(bookA).join('|') || normT(bookA || '');
  if (!xs.length || !bn) return 'unknown';
  if (xs.some((x) => x.length >= 3 && (bn.includes(x) || x.includes(bn)))) return 'match';
  const words = (v) => (String(v).toLowerCase().match(/[a-z]{4,}/g) || []);
  const bw = words(bookA);
  if (words(infoA).some((w) => bw.includes(w))) return 'match';
  // 한글로 옮긴 이름 ↔ 영어 이름처럼 글자가 달라 비교할 수 없으면 '모름' (다른 사람이라고 단정하지 않음)
  const hx = xs.some((x) => HANGUL.test(x)), lx = xs.some((x) => /[a-z]/.test(x));
  if ((hx && !lx && !HANGUL.test(bn)) || (lx && !hx && !/[a-z]/.test(bn))) return 'unknown';
  return 'conflict';
}
function matchBook(info, st) {
  const tiers = titleTiers(info.t, info.sub);
  for (let i = 0; i < tiers.length; i++) {
    const keys = tiers[i];
    if (!keys.length) continue;
    let cand = [];
    keys.forEach((k) => { (TITLE_IDX[k] || []).forEach((id) => cand.push(BK[id])); });
    Object.values(st.manual).forEach((b) => { if (!b.ghost && keys.includes(normT(b.t))) cand.push(b); });
    cand = Array.from(new Set(cand.filter(Boolean)));
    if (!cand.length) continue;
    const same = cand.filter((b) => b.lang === info.lang);
    if (same.length) cand = same;
    const rel = cand.map((b) => [b, authorRel(info.a, b.a)]);
    const hits = rel.filter((x) => x[1] === 'match').map((x) => x[0]);
    const unk = rel.filter((x) => x[1] === 'unknown').map((x) => x[0]);
    // 같은 제목이라도 저자가 다르면 다른 책 (명작·옛이야기는 같은 제목 책이 많음)
    const pool = hits.length ? hits : unk;
    if (!pool.length) return null;
    pool.sort((x, y) => (y.rev || 0) - (x.rev || 0));
    return { id: pool[0].id, sure: hits.length > 0 && i < 2 };
  }
  return null;
}
// 못 맞췄을 때 '제목으로 찾기'에 미리 넣어 줄 검색어
function searchWord(info) { return latinPart(info.t) || cleanTitle(info.t).split(/\s*[:/=|]\s*/)[0] || ''; }
function sameVol(a, b) {
  const x = normT(a), y = normT(b);
  if (!x || !y) return false;
  if (x === y || (y.length >= 5 && x.endsWith(y)) || (x.length >= 5 && y.endsWith(x))) return true;
  // 제목 끝에 군더더기가 조금 붙은 같은 권 (12/20: 'A big guy took my ball! sike') · 숫자가 붙으면 다른 권(… 1 / … 12)
  const s = x.length <= y.length ? x : y, l = s === x ? y : x, tail = l.slice(s.length);
  return s.length >= 12 && l.startsWith(s) && /^[a-z]{1,4}$/.test(tail) && !/\d$/.test(s);
}
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]); }
async function bookInfo(isbn, ask) {
  const cache = isbnCache();
  const kr = /^(97889|97911)/.test(isbn);
  // 기억해 둔 책 정보: 국내 책이거나 Open Library 시리즈 표기까지 본 것만 그대로 (12/20 전에 기억한 외국 책은 시리즈 표기를 더 봄)
  if (cache[isbn] && (kr || cache[isbn].ol)) return cache[isbn];
  if (cache[isbn]) return olMore(isbn, Object.assign({}, cache[isbn]), cache);
  // 시트는 처음 깨어날 때 몇 초 걸리고 안에서 두세 곳에 물어서 넉넉히
  const srv = [() => nlBooks(isbn, ask), 20000, '시트'];
  const srcs = kr ? [srv, [() => googleBooks(isbn), 7000, '구글(키 없이)']] : [srv, [() => openLibrary(isbn), 7000, 'Open Library'], [() => googleBooks(isbn), 5000, '구글(키 없이)']];
  let info = null;
  LOOK = { isbn, steps: [], srv: null };
  for (const [f, ms, name] of srcs) {
    try { info = await withTimeout(f(), ms); } catch (e) {
      info = null;
      const m = String((e && e.message) || e);
      if (name === '시트') { if (!LOOK.srv || !LOOK.srv.err) LOOK.srv = { err: m === 'timeout' ? (ms / 1000) + '초 넘게 응답 없음' : m.slice(0, 60) }; }
      else LOOK.steps.push(name + ' ' + (m === 'timeout' ? '응답 없음' : m.replace('책 정보 서버 응답 ', '').slice(0, 30)));
      if (info) break;
      continue;
    }
    if (info) break;
    if (name !== '시트') LOOK.steps.push(name + ' 없음');
  }
  if (!kr) return olMore(isbn, info, cache);
  if (info) { cache[isbn] = info; try { localStorage.setItem(ISBN_KEY, JSON.stringify(cache)); } catch (e) { /* 무시 */ } }
  return info;
}
// 외국 책: Open Library 판 기록에서 시리즈 표기·쪽수·지은이 표기를 더함 (다른 곳에서 못 찾았으면 이걸로)
async function olMore(isbn, info, cache) {
  try {
    const o = await withTimeout(olEdition(isbn), 6000);
    if (o) {
      if (!info) info = o;
      else {
        if (!info.sr && o.sr) info.sr = o.sr;
        if (!info.pg && o.pg) info.pg = o.pg;
        if (o.by) info.by = o.by;
        if (!info.a && o.a) info.a = o.a;
        if (o.pub && o.pub !== info.pub) info.opub = o.pub;     // 임프린트('Beginner Books')는 Open Library 쪽에만 있을 때가 많음
      }
      LOOK.steps.push('Open Library ' + (o.sr ? '시리즈 「' + o.sr.slice(0, 40) + '」' : '찾음'));
    } else LOOK.steps.push('Open Library 없음');
    if (info) info.ol = 1;                                    // 물어본 걸 표시 (없다는 답도) → 다음엔 다시 안 물음
  } catch (e) { LOOK.steps.push('Open Library ' + (String((e && e.message) || e) === 'timeout' ? '응답 없음' : '오류')); }
  if (info) { cache[isbn] = info; try { localStorage.setItem(ISBN_KEY, JSON.stringify(cache)); } catch (e) { /* 무시 */ } }
  return info;
}
// ---- 잠수네엔 '○○ 시리즈' 한 줄로만 있는 책 (예: Supertato 시리즈) → 바코드 책을 그 시리즈의 '한 권'으로
// 시리즈 이름 → 책ID들 (데이터가 바뀌면 다시 만듦)
let SER_IDX = null, SER_ALL = null, SER_LIST = null;
// '○○ 시리즈' 한 줄 + 갈래가 붙은 한 줄('Magic School Bus 시리즈: 오리지널 그림책', 'Scholastic Reader 시리즈: Magic School Bus')
const SER_RE = /^(.+?)\s*시리즈\s*(?:[(（][^)）]*[)）])?\s*(?:[:：]\s*(.+?))?\s*$/;
function isSeries(b) { return !!b && SER_RE.test(b.t || ''); }
// 갈래 표기 중 영어 이름(다른 시리즈 이름일 수 있음): 'Magic School Bus Rides Again 챕터북' → 'Magic School Bus Rides Again'
//   'Level 2'·'Stage 1'·'Set A' 같은 단계 표기, 한글 갈래(오리지널 그림책)는 이름으로 안 씀
function serSub(t) {
  const m = SER_RE.exec(t || '');
  const q = m && m[2] ? m[2].replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
  if (!/[A-Za-z]{3,}/.test(q) || /^(?:level|stage|band|set|book|books|step|grade|pre-?reader)\b/i.test(q)) return '';
  return q;
}
function serIdx() {
  if (SER_IDX && SER_ALL === ALL) return SER_IDX;
  SER_IDX = {}; SER_ALL = ALL; SER_LIST = [];
  ALL.forEach((b) => {
    const m = SER_RE.exec(b.t || '');
    if (!m) return;
    SER_LIST.push(b);
    // 이름 속 한글 갈래도 떼서 한 번 더 ('Magic School Bus 챕터북' → 'Magic School Bus')
    const en = m[1].replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const nms = [m[1], /[A-Za-z]{3,}/.test(en) && en !== m[1] ? en : '', serSub(b.t)].filter(Boolean);
    // 끝의 Books·Readers·Series를 뗀 이름도 ('Bright and Early Books' ↔ 책 정보의 'A bright and early book')
    nms.slice().forEach((nm) => { const x = nm.replace(/\s+(?:books?|readers?|series)$/i, '').trim(); if (x !== nm && /[A-Za-z]{3,}/.test(x) && x.split(/\s+/).length >= 2) nms.push(x); });
    nms.forEach((nm) => altKeys(nm).forEach((k) => { if (k.length >= 3 && !(SER_IDX[k] || []).includes(b.id)) (SER_IDX[k] || (SER_IDX[k] = [])).push(b.id); }));
  });
  return SER_IDX;
}
// 책 정보 제목에서 [시리즈 이름, 권 제목] 후보 뽑기
//  "Supertato: Evil Pea and the Beanstalk" · "Should I Share My Ice Cream? (An Elephant and Piggie Book)" · 제목=시리즈 + 부제=권 제목
// 책 정보의 시리즈 표기 정리: 'Bright and Early Books for Beginning Beginners BE#23' → 'Bright and Early Books'
//  'A bright and early book -- BE25' → 'bright and early book' · 'I Can Read Level 1' → 'I Can Read' · '이야기 마법사 ; 35' → '이야기 마법사'
function srClean(sr) {
  let x = String(sr || '').split(/\s*(?:\||\/\/)\s*/)[0].trim();
  for (let i = 0; i < 3; i++) {
    x = x.replace(/\s*(?:--|;|,|:|\.|#)?\s*(?:BE|no\.?|vol\.?|book|level|stage|step|#)\s*#?\s*\d+[a-z]?\s*\.?\s*$/i, '')
      .replace(/\s*(?:--|;|,|:|#)\s*\d+\s*\.?\s*$/, '').trim();
  }
  return x.replace(/\s+for\s+beginning\s+beginners\b.*$/i, '').replace(/^\s*\(?\s*(?:an?|the)\s*\)?\s+/i, '').replace(/[.\s]+$/, '').trim();
}
function volParts(info) {
  const raw = String(info.t || ''), c = cleanTitle(raw), sub = cleanTitle(info.sub || ''), out = [];
  const nameOf = (x) => x.replace(/^(?:an?|the)\s+/i, '').replace(/\s+(?:books?|series|stories|story|readers?|adventures?)\b.*$/i, '').replace(/\s*(?:#|no\.?|vol\.?|book)\s*\d+\s*$/i, '').trim();
  // 책 정보에 시리즈 이름이 따로 있으면 그게 먼저 (알라딘 'Horrid Henry', 국중 '이야기 마법사 ; 35')
  const sr = srClean(info.sr);
  if (sr && c) {
    out.push([sr, c, c, 1], [nameOf(sr), c, c, 1]);
    // 'Horrid Henry Early Reader' → 'Horrid Henry Early' → 'Horrid Henry' (잠수네 줄 이름이 더 짧을 때)
    const ws = sr.split(/\s+/);
    for (let n = ws.length - 1; n >= 2; n--) out.push([ws.slice(0, n).join(' '), c, c, 1]);
  }
  const m = /^(.+?)\s*[:：]\s*(.+)$/.exec(c) || /^(.+?)\s+[-–—]\s+(.+)$/.exec(c);
  if (m) out.push([m[1], m[2], m[1] + ': ' + m[2]]);
  // 국내 시리즈 표기: "이야기 마법사. 35, 백조 왕자" · "Usborne Phonics Readers 3: Ted's Shed"
  const k = /^(.+?)[.\s]+(?:#|no\.?\s*|vol\.?\s*)?\d+\s*[,.:]\s*(.+)$/i.exec(c);
  if (k) out.push([k[1], k[2], k[2]]);
  const p = /[(（]([^)）]+)[)）]/.exec(raw);
  if (p && c) out.push([nameOf(p[1]), c, c]);
  if (sub) { out.push([c, sub, c + ': ' + sub]); out.push([nameOf(sub), c, c]); }
  return out.filter((x) => x[0] && normT(x[1]).length >= 3);
}
function seriesVol(info) {
  const idx = serIdx();
  for (const [head, , full, fromSr] of volParts(info)) {
    let bs = [];
    altKeys(head).forEach((k) => (idx[k] || []).forEach((id) => bs.push(BK[id])));
    bs = Array.from(new Set(bs.filter(Boolean))).filter((b) => b.lang === info.lang && (fromSr || authorRel(info.a, b.a) !== 'conflict'));
    if (!bs.length) continue;
    return { ser: pickLine(bs, info), vt: full };
  }
  return seriesByAuthor(info) || seriesByPub(info);
}
// 출판사 표기가 잠수네 시리즈 이름(두 낱말 넘는 임프린트)과 같으면 그 줄들 중에서 (12/20: Would You Rather Be a Bullfrog? → 'Beginner Books')
function seriesByPub(info) {
  const c = cleanTitle(info.t);
  const pubs = [info.pub, info.opub].filter(Boolean).join(', ');
  if (!pubs || normT(c).length < 3) return null;
  const idx = serIdx();
  const segs = String(pubs).split(/\s*[,;/]\s*|\s*\(\s*|\s*\)\s*/).map((x) => x.replace(/\b(?:inc|ltd|llc|co|div\.?\s+of.*)\.?$/i, '').trim()).filter((x) => x.split(/\s+/).length >= 2);
  for (const head of segs) {
    let bs = [];
    altKeys(head).forEach((k) => (idx[k] || []).forEach((id) => bs.push(BK[id])));
    bs = Array.from(new Set(bs.filter(Boolean))).filter((b) => b.lang === info.lang);
    if (bs.length) return { ser: pickLine(bs, info), vt: c };
  }
  return null;
}
// 같은 시리즈 이름의 여러 줄 중 고르기 (Magic School Bus: 오리지널 그림책 · TV · 챕터북 · Rides Again · Phonics …)
//  - 그 줄만의 이름 낱말(Rides Again, Phonics, Liz …)이 책 제목에 있으면 그 줄, 없으면 그런 줄은 뒤로
//  - 단계(Level 2 등)가 제목과 같으면 앞으로, 다르면 뒤로
//  - 쪽수: 70쪽 넘으면 챕터북 줄, 그보다 적으면 챕터북 줄은 뒤로 · 리더스 표시가 없으면 리더스 줄은 뒤로
//  - '오리지널' 줄·같은 작가를 조금 앞으로, 나머지는 인기순
function pickLine(bs, info) {
  if (bs.length < 2) return bs[0];
  const txt = [info.t, info.sub, info.sr].filter(Boolean).join(' ');
  const tw = new Set(serWords(cleanTitle(txt)));
  // 지은이 표기 속 낱말 (줄 갈래가 'Dr. Seuss'·'P.D. Eastman'처럼 지은이 이름인 경우) — 제목보다 약하게
  const aw = new Set(serWords([info.a, info.by].filter(Boolean).join(' ')));
  const lw = bs.map((b) => { const m = SER_RE.exec(b.t || '') || []; return new Set(serWords((m[1] || b.t) + ' ' + serSub(b.t))); });
  const common = new Set(Array.from(lw[0]).filter((w) => lw.every((s) => s.has(w))));
  const lvOf = (t) => { const m = /\b(level|stage|band|step|set)\s*([0-9]+|[a-z]\b)/i.exec(String(t || '')); return m ? m[1].toLowerCase() + m[2].toLowerCase() : ''; };
  const myLv = lvOf(txt);
  const reader = /\b(level|reader|readers|phonics|step into reading|i can read|ready-to-read|ready to read)\b/i.test(txt + ' ' + (info.pub || ''));
  const score = (b, i) => {
    let s = 0;
    const ex = Array.from(lw[i]).filter((w) => !common.has(w) && !/^(level|stage|band|set|step|original)$/.test(w));
    const hit = ex.filter((w) => tw.has(w)).length, ahit = !hit && ex.length && ex.every((w) => aw.has(w)) ? 1 : 0;   // 갈래 이름 전체가 지은이일 때만
    s += hit * 3 + Math.min(ahit, 1); if (ex.length && !hit && !ahit) s -= 2;
    const q = (SER_RE.exec(b.t || '') || [])[2] || '';
    const lv = lvOf(q);
    if (lv && myLv) s += lv === myLv ? 3 : -3;
    const ch = b.ec === 'ch' || /챕터북/.test(q);
    if (info.pg >= 70) s += ch ? 2 : -1; else if (info.pg > 0 && ch) s -= 2;
    if (b.ec === 'rd' && !reader) s -= 1;
    if (/오리지널/.test(q)) s += 1;
    // 줄의 갈래 이름(Early Reader 등)이 책 정보(제목·시리즈 이름)에 그대로 있으면 그 줄 (낱말로는 흔한 말이라 따로)
    //  (줄 이름 앞부분도 함께 있어야: 'Scholastic Reader 시리즈: Magic School Bus'는 Magic School Bus 책마다 걸리면 안 됨)
    const subN = normT(serSub(b.t)), mainN = normT((SER_RE.exec(b.t || '') || [])[1] || ''), allN = normT(txt);
    if (subN.length >= 5 && mainN && allN.includes(subN) && allN.includes(mainN)) s += 4;
    const ar = authorRel([info.a, byNames(info.by)].filter(Boolean).join(', '), b.a);
    if (ar === 'match') s += 2; else if (ar === 'conflict' && !/외\s*$/.test(b.a || '')) s -= 1;
    return s;
  };
  return bs.map((b, i) => [b, score(b, i)]).sort((x, y) => y[1] - x[1] || (y[0].rev || 0) - (x[0].rev || 0))[0][0];
}
// 같은 작가의 시리즈 중, 시리즈 이름 낱말이 책 제목에 들어 있는 것 (예: 'Meg and the Dragon' + Helen Nicoll → Meg and Mog 시리즈)
const SER_STOP = new Set(['the', 'and', 'for', 'with', 'little', 'big', 'book', 'books', 'story', 'stories', 'series', 'first', 'your', 'my', 'new', 'all', 'about', 'what', 'who', 'how', 'can', 'you', 'are', 'not', 'too', 'day', 'one', 'two', 'three', 'time', 'out', 'and', 'level', 'reader', 'readers', 'early', 'set', '시리즈']);
function serWords(t) { return (String(t || '').toLowerCase().match(/[a-z]{3,}/g) || []).filter((w) => !SER_STOP.has(w)); }
function seriesByAuthor(info) {
  if (!info.a) return null;
  const tw = new Set(serWords(cleanTitle(info.t)));
  if (!tw.size) return null;
  const idx = serIdx();
  let best = null;
  (SER_LIST || []).forEach((b) => {
    if (b.lang !== info.lang) return;
    // 시리즈 이름 속 작가 이름 낱말은 빼고, 남은 낱말의 절반 넘게 또는 첫 낱말(보통 주인공 이름)이 제목에 있어야
    const an = new Set(String(b.a || '').toLowerCase().match(/[a-z]{3,}/g) || []);
    const m = SER_RE.exec(b.t || '') || [];
    const sw = Array.from(new Set(serWords((m[1] || '') + ' ' + serSub(b.t)))).filter((w) => !an.has(w));
    const n = sw.filter((w) => tw.has(w)).length;
    if (!n || !(n * 2 > sw.length || tw.has(sw[0])) || authorRel(info.a, b.a) !== 'match') return;
    if (!best || n > best.n) best = { n, bs: [b] }; else if (n === best.n) best.bs.push(b);
  });
  return best ? { ser: pickLine(best.bs, info), vt: cleanTitle(info.t) } : null;
}
// 제목으로는 못 찾았지만 같은 지은이의 잠수네 시리즈가 있는 책 (A to Z Mysteries처럼 권마다 제목이 다르고 잠수네엔 시리즈 한 줄만)
//  → 그 지은이의 시리즈들을 후보로 (책 정보의 쪽수에 맞는 갈래·인기순)
function seriesOfAuthor(info) {
  if (!info || !info.a) return [];
  serIdx();
  // 지은이 이름 전체가 같은 줄만 (성이나 이름 한 낱말만 같은 'Simon Beecroft' 같은 건 빼려고)
  const names = authorNames([info.a, byNames(info.by)].filter(Boolean).join(', ')).filter((n) => n.length >= 6);
  if (!names.length) return [];
  const bs = (SER_LIST || []).filter((b) => b.lang === info.lang && names.some((n) => authorNames(b.a).some((x) => x.includes(n)) || normT(b.a).includes(n)));
  if (!bs.length) return [];
  const first = pickLine(bs, info);
  return [first].concat(bs.filter((b) => b !== first).sort((x, y) => (y.rev || 0) - (x.rev || 0))).slice(0, 6).map((b) => b.id);
}
// 권 제목 다듬기 (도서관 목록 표기): '(The)Fire Cat' → 'The Fire Cat', 'Supertato :Run' → 'Supertato: Run'
function tidyVol(t) {
  return String(t || '').replace(/^\(\s*(the|an|a)\s*\)\s*/i, (m, x) => x[0].toUpperCase() + x.slice(1).toLowerCase() + ' ')
    .replace(/\s*:\s*/g, ': ').replace(/\s+/g, ' ').trim();
}
// 도서관 색인이 같은 시리즈의 엉뚱한 갈래 줄을 가리키는 경우 바로잡기 (12/20 점검: 다줄 시리즈 권 356개 중 19개)
//  예: 'Silly Tilly's valentine' → I Can Read!: Arthur(J4) ✗ → I Can Read!: Silly Tilly(J3) · 'Oscar otter' → Frog and Toad(J4) ✗ → Otter(J2)
//  줄 갈래 이름 낱말이 권 제목에 하나도 없고, 형제 줄 중 딱 하나만 갈래 이름 낱말이 모두 제목에 있을 때만 바꿈
const LINE_STOP = new Set(['stage', 'step', 'band', 'grade', 'original', 'part']);
function lineWords(t) { return serWords(String(t || '').replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, ' ')).filter((w) => !LINE_STOP.has(w)); }
function fixLine(ser, vt) {
  const m = SER_RE.exec((ser && ser.t) || '');
  if (!m || !m[2] || !vt) return ser;
  const tw = new Set(lineWords(vt)), mine = lineWords(m[2]);
  if (!mine.length || mine.some((w) => tw.has(w))) return ser;
  serIdx();
  const main = normT(m[1]);
  const sib = (SER_LIST || []).filter((b) => b.id !== ser.id && b.lang === ser.lang && normT((SER_RE.exec(b.t) || [])[1] || '') === main)
    .filter((b) => { const ws = lineWords((SER_RE.exec(b.t) || [])[2] || ''); return ws.length && ws.every((w) => tw.has(w)); });
  return sib.length === 1 ? sib[0] : ser;
}
function volBook(ser, vt, st, isbn, pg, a) {
  vt = tidyVol(vt);
  const same = Object.values(st.manual).find((b) => !b.ghost && b.link === ser.id && sameVol(b.t, vt))
    // 우리 집이 [직접 입력]으로 먼저 넣은 같은 제목의 책 (시리즈 연결 없음) → 그 책으로 (12/12: arthur and the baby)
    || Object.values(st.manual).find((b) => !b.ghost && !b.link && b.lang === ser.lang && normT(b.t) === normT(vt));
  if (same) return { id: same.id, how: 'series' };
  return { nb: { t: vt, a: a || ser.a, lv: ser.lv, pg: pg || ser.pg || 0, lang: ser.lang, link: ser.id, sr: ser.t, ec: ser.ec, isbn }, how: 'series' };
}
// 한 바코드가 잠수네 책 여러 권과 이어진 경우: 같은 제목의 여러 판이면 'ed'(고르면 기억), 서로 다른 책이면 'set'(전집 공통 번호 → 매번 고름)
function multiOf(isbn) {
  const ms = (ISM[isbn] || []).filter((id) => BK[id]);
  if (ms.length < 2) return null;
  return { ids: ms, kind: new Set(ms.map((id) => normT(BK[id].t))).size === 1 ? 'ed' : 'set' };
}
async function findIsbn(isbn, st, ask) {
  if (isProdCode(isbn) && !ISB[isbn] && !(ISM[isbn] || []).length) {
    const mid = (st.isbnMap || {})[isbn];
    return mid && (BK[mid] || st.manual[mid]) ? { id: mid, how: 'mine' } : { upc: isbn };
  }
  const mu = multiOf(isbn);
  // 0) 우리 집이 고른 적 있는 바코드 (가족 공통) — 전집 공통 번호는 권마다 달라서 기억을 안 씀
  const mine = (st.isbnMap || {})[isbn];
  // 예전에 시리즈 한 줄로 기억한 바코드는 권을 다시 알아봄 (못 알아내면 맨 끝에 그 시리즈로)
  const mineSer = mine && isSeries(BK[mine]) ? mine : '';
  if (mine && !mineSer && (BK[mine] || st.manual[mine]) && !(mu && mu.kind === 'set')) return { id: mine, how: 'mine' };
  // 1) 우리 자료(도서관 장서로 만든 ISBN 색인) → 인터넷 없이 바로
  //    한 바코드가 잠수네 책 여러 권과 이어지면 고르게 함 (읽은 적 있는 책·전에 고른 책을 위로)
  if (mu) return { cands: mine && mu.ids.includes(mine) ? [mine].concat(mu.ids.filter((x) => x !== mine)) : mu.ids, how: 'multi', kind: mu.kind };
  let hit = ISB[isbn];
  // 색인이 시리즈 한 줄만 가리키면(권 제목 없음) → 아래에서 권 제목을 알아봄
  if (typeof hit === 'string' && isSeries(BK[hit])) hit = [hit, ''];
  else if (Array.isArray(hit) && hit[2] && isSeries(BK[hit[0]])) hit = [hit[0], ''];
  if (typeof hit === 'string' && BK[hit]) return { id: hit, how: 'index' };
  if (Array.isArray(hit) && hit[2] && BK[hit[0]]) return { id: hit[0], how: 'index?' };
  if (Array.isArray(hit) && BK[hit[0]]) {
    const ser = fixLine(BK[hit[0]], hit[1]);
    let vt = hit[1], pg = 0;
    const same = vt && volBook(ser, vt, st, isbn);
    if (same && same.id) return same;
    try {
      const g = await withTimeout(bookInfo(isbn, ask), 15000);
      if (g) { pg = g.pg || 0; if (!vt) { const sv = seriesVol(g); vt = sv && sv.ser.id === ser.id ? sv.vt : cleanTitle(g.t); } }
    } catch (e) { /* 쪽수는 없어도 됨 */ }
    if (!vt) return { id: ser.id, how: 'index' };          // 권 제목을 끝내 모르면 시리즈로 열고, 기록할 때 권을 고르게
    return volBook(ser, vt, st, isbn, pg);
  }
  // 2) 우리 자료에 없을 때만 바깥 책 정보(국립중앙도서관·구글 북스)로 제목을 알아내서 잠수네 제목과 맞춤
  const info = await bookInfo(isbn, ask);
  if (!info) return mineSer ? { id: mineSer, how: 'mine' } : {};
  const m = matchBook(info, st);
  // 같은 제목의 잠수네 책(한 권짜리)이 있으면 그 책. 시리즈 한 줄과만 맞으면 → 그 시리즈의 '한 권'으로 (시리즈 전체를 읽은 게 되지 않게)
  if (m && !isSeries(BK[m.id])) return { id: m.id, how: m.sure ? 'title' : 'title?' };
  const sv = seriesVol(info);
  if (sv) return volBook(sv.ser, sv.vt, st, isbn, info.pg, info.a);
  if (mineSer) return { id: mineSer, how: 'mine' };
  if (!m) {
    const sa = seriesOfAuthor(info);
    if (sa.length) return { cands: sa, how: 'multi', kind: 'ser', vt: tidyVol(cleanTitle(info.t)), a: info.a, pg: info.pg || 0 };
  }
  return m ? { id: m.id, how: m.sure ? 'title' : 'title?' }
    : { nb: { t: info.t, a: info.a, pg: info.pg, lang: info.lang, pub: info.pub, isbn }, how: 'new', q: searchWord(info) };
}

// ---- 도서관 청구기호 · 대출 상태
// 앱이 직접 못 가는 곳(http 주소, 인증키 필요)은 우리 구글 시트(Apps Script)가 대신 가져다 줌: a='lib'
//   gb    = 강북구 도서관 Open API (강북문화정보도서관 청구기호·도서상태)
//   nowon / sb = 노원구립·성북구립 도서관 홈페이지 검색 (월계·월계어린이·장위 — 화면 구조 확인 중)
//   (국립중앙도서관 KOLIS-NET 종합목록은 확인해 보니 소장처·청구기호 칸이 비어 있어서 안 씀)
// 해석은 여기(앱)에서 함 → 고칠 때 시트 코드는 그대로 두고 앱만 바꾸면 됨
const CALL_KEY = 'jamsu.call.v1';
const CALL_TTL = 6 * 3600 * 1000;           // 대출 상태 때문에 6시간마다 새로
const CALL_KEEP = 30 * 24 * 3600 * 1000;    // 목록에 보여 줄 청구기호는 30일 보관
const LIB_SHORT = ['강북', '월계', '장위', '월계어린이'];
const AUTO_CALLS = false;   // 목록 자동 받기 (강북 API 한도 때문에 지금은 끔 — 집 컴퓨터에서 모아 넣음)
// 청구기호 하나 고르기: 폰에서 새로 받은 것(30일 안) → 없으면 미리 모아 넣은 것
function callOf(id, li, cc) {
  if (cc === undefined) cc = CallCache.get(id);
  const g = cc && Date.now() - cc.at < CALL_KEEP && cc.r && cc.r[li];
  if (g && g.cn && g.cn.length) return g;
  const p = CALLS[id] && CALLS[id][li];
  return p ? { cn: p[0], sure: !!p[1], loc: p[2], st: '', more: 0 } : null;
}
const CallCache = {
  m: null,
  all() {
    if (!this.m) { try { this.m = JSON.parse(localStorage.getItem(CALL_KEY) || '{}'); } catch (e) { this.m = {}; } }
    return this.m;
  },
  get(id) { return this.all()[id] || null; },
  put(id, v) {
    const m = this.all(); m[id] = v;
    const ks = Object.keys(m);
    if (ks.length > 4000) ks.sort((a, b) => m[a].at - m[b].at).slice(0, ks.length - 4000).forEach((k) => { delete m[k]; });
    try { localStorage.setItem(CALL_KEY, JSON.stringify(m)); } catch (e) { /* 저장 공간 부족은 무시 */ }
  },
};
let ISBN_OF = null;
function isbnsOf(id, isbnMap) {
  if (!ISBN_OF) {
    ISBN_OF = {};
    Object.keys(ISB).forEach((k) => { const v = ISB[k]; const bid = Array.isArray(v) ? v[0] : v; (ISBN_OF[bid] || (ISBN_OF[bid] = [])).push(k); });
  }
  const out = (ISBN_OF[id] || []).slice();
  Object.keys(isbnMap || {}).forEach((k) => { if (isbnMap[k] === id && !out.includes(k)) out.push(k); });
  return out;
}
function xmlDoc(text) {
  try {
    const d = new DOMParser().parseFromString(String(text || ''), 'text/xml');
    return d.getElementsByTagName('parsererror').length ? null : d;
  } catch (e) { return null; }
}
function xt(el, tag) { const x = el.getElementsByTagName(tag)[0]; return x ? String(x.textContent || '').trim() : ''; }
function parseGb(text) {
  const d = xmlDoc(text);
  if (!d) return null;
  const items = Array.from(d.getElementsByTagName('item')).map((it) => ({
    t: xt(it, 'title'), a: xt(it, 'author'), isbn: xt(it, 'isbn').replace(/[^\dX]/gi, ''), cn: xt(it, 'callNo'),
    st: xt(it, 'bookStatus'), lib: xt(it, 'manageCode'), vol: xt(it, 'vol') }));
  return { code: xt(d, 'resultCode'), msg: xt(d, 'resultMsg'), total: Number(xt(d, 'totalCount')) || items.length, items };
}
function parseKolis(text) {
  const d = xmlDoc(text);
  if (!d) return null;
  const recs = Array.from(d.getElementsByTagName('call_no')).map((c) => c.parentNode);
  return recs.map((r) => ({ place: (xt(r, 'place_info') + ' ' + xt(r, 'manage_name')).trim(), cn: xt(r, 'call_no'),
    isbn: xt(r, 'isbn').replace(/[^\dX]/gi, ''), t: xt(r, 'title_info') }));
}
function libOfPlace(p) {
  if (/월계\s*어린이/.test(p)) return 3;
  if (/월계/.test(p)) return 1;
  if (/장위/.test(p)) return 2;
  if (/강북\s*문화\s*정보/.test(p)) return 0;
  return -1;
}
function stText(s) {
  s = String(s || '');
  if (!s) return '';
  if (/예약/.test(s)) return '예약 중';
  if (/배가|비치|대출\s*가능|소장자료/.test(s)) return '대출 가능';
  if (/대출|관외|상호대차/.test(s)) return '대출 중';
  return s.replace(/\(.*?\)/g, '').trim();
}
// 복본 표시(=2, c.2)는 빼고 같은 청구기호는 하나로
function cnKey(cn) { return String(cn || '').replace(/\s*(=\s*\d+|c\.?\s*\d+)\s*$/i, '').replace(/\s+/g, ' ').trim(); }
function gbKeywords(b) {
  const t = String(b.t || '').replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').split(/[:;=/]/)[0].replace(/시리즈\s*$/, '').replace(/\s+/g, ' ').trim();
  const out = [t];
  const ws = t.split(' ').filter((w) => w.length >= 2);
  if (ws.length > 2) out.push(ws.slice(0, 2).join(' '));
  return Array.from(new Set(out.filter((x) => x.length >= 2)));
}
// 한 도서관 결과 정리: 같은 ISBN(같은 판)이면 확실, 제목·저자만 같으면 '?' 표시
function pickItems(items, isbns, b) {
  const set = new Set(isbns);
  let hit = items.filter((x) => x.isbn && set.has(x.isbn)), sure = true;
  if (!hit.length) {
    const k = normT(gbKeywords(b)[0] || b.t);
    hit = items.filter((x) => { const n = normT(String(x.t).split(/[:=/]/)[0]); return n && (n === k || (k.length >= 6 && n.startsWith(k))) && authorRel(b.a, x.a) !== 'conflict'; });
    sure = false;
  }
  if (!hit.length) return null;
  const cns = [];
  hit.forEach((x) => { const c = cnKey(x.cn); if (c && !cns.includes(c)) cns.push(c); });
  const sts = hit.map((x) => stText(x.st)).filter(Boolean);
  const st = sts.includes('대출 가능') ? '대출 가능' : sts[0] || '';
  return { cn: cns.slice(0, 4), more: Math.max(0, cns.length - 4), st, n: hit.length, sure };
}
// 강북 API 검색 한 번: 인증키 파라미터 이름(ServiceKey / serviceKey)은 되는 쪽을 기억
const GB_URL = 'http://openapi.gblib.or.kr/OpenAPI/service/SearchBook/getSearchBook';
// temp = 도서관이 따로 준 임시 키(데이터 안에 있음, 공공데이터포털 개편 뒤 발급 키는 강북 쪽과 안 맞음)
// ServiceKey/serviceKey = 시트에 넣어 둔 공공데이터포털 키
let GB_VARIANTS = ['temp', 'ServiceKey', 'serviceKey'];
function gbVariants() { return GB_VARIANTS.filter((v) => v !== 'temp' || GBK); }
function gbVariant() { const vs = gbVariants(); try { const v = localStorage.getItem('jamsu.gbk'); return vs.includes(v) ? v : vs[0]; } catch (e) { return vs[0]; } }
function gbReq(kw, n, v) {
  const key = v === 'temp' ? 'ServiceKey=' + encodeURIComponent(GBK) : v + '={GB_KEY}';
  return { src: 'api', q: { url: GB_URL + '?' + key + '&keyword=' + encodeURIComponent(kw) + '&lib=MA&numOfRows=' + (n || 100) + '&pageNo=1' } };
}
async function gbSearch(kw, post, log) {
  const first = gbVariant();
  const order = [first].concat(gbVariants().filter((v) => v !== first));
  let last = { items: [], err: '' };
  for (const v of order) {
    const res = await post([gbReq(kw, 100, v)], log && v !== 'temp');
    if (!res || !Array.isArray(res.res)) return { items: [], err: 'old' };
    let x = res.res[0];
    if (x && x.error === '허용 안 된 요청') {                       // 시트 코드가 'api'를 모르는 예전 판 → 예전 방식
      const r2 = await post([{ src: 'gb', q: { keyword: kw, lib: 'MA', n: 100 } }], log);
      x = r2 && r2.res && r2.res[0];
    }
    const p = x && x.ok ? parseGb(x.text) : null;
    if (!p) { last = { items: [], err: 'bad' }; continue; }
    if (p.code && p.code !== '00') {
      if (/LIMITED NUMBER/i.test(p.msg)) return { items: [], err: 'gbquota' };          // 하루 한도: 다른 키로 바꿔도 소용없음
      last = { items: [], err: /NOT REGISTERED/i.test(p.msg) ? 'gbkey' : 'gb', msg: p.code + ' ' + p.msg }; continue;
    }
    if (v !== first) { try { localStorage.setItem('jamsu.gbk', v); } catch (e) { /* 무시 */ } }
    return { items: p.items, err: '', variant: v };
  }
  return last;
}
// 책 하나 → { at, r: { 0: {cn[], st, sure}, ... }, err }
async function lookupCalls(b, libs, isbnMap, post) {
  const isbns = isbnsOf(b.id, isbnMap);
  const out = { at: Date.now(), r: {}, err: '' };
  if (!libs.includes(0)) return out;                     // 월계·장위·월계어린이는 집 컴퓨터에서 모은 청구기호로 (준비 중)
  const kws = gbKeywords(b);
  if (!kws.length) return out;
  let r = await gbSearch(kws[0], post, false);
  if (r.err === 'old' || r.err === 'gbkey' || r.err === 'gb' || r.err === 'gbquota') { out.err = r.err; return out; }
  let items = r.items;
  // 첫 검색어로 못 찾으면 짧은 검색어로 한 번 더
  if (!pickItems(items, isbns, b) && kws.length > 1) {
    const r2 = await gbSearch(kws[1], post, false);
    if (!r2.err) items = items.concat(r2.items);
  }
  const g = pickItems(items, isbns, b);
  if (g) out.r[0] = g;
  else if (gbVariant() !== 'temp') { try { await post([gbReq(kws[0], 100, gbVariant())], true); } catch (e) { /* 점검 기록만 */ } }
  return out;
}
// 여러 권을 한 번에 (목록을 열면 저절로): 시트 한 번 호출에 최대 15권, 못 찾은 책만 짧은 검색어로 한 번 더
async function lookupMany(books, isbnMap, post) {
  const v = gbVariant();
  const now = Date.now(), out = [];
  const one = async (list, kwi) => {
    const reqs = list.map((b) => gbReq(gbKeywords(b)[kwi], 100, v));
    const res = await post(reqs, false);
    if (!res || !Array.isArray(res.res)) return { err: 'old' };
    const got = [];
    for (let i = 0; i < list.length; i++) {
      const x = res.res[i] || {};
      if (x.error === '허용 안 된 요청') return { err: 'old' };
      const p = x.ok ? parseGb(x.text) : null;
      if (p && p.code && p.code !== '00') return { err: p.code === '99' || /NOT REGISTERED/i.test(p.msg) ? 'gbkey' : 'gb' };
      got.push(p ? p.items : null);
    }
    return { got };
  };
  const first = books.filter((b) => gbKeywords(b).length);
  if (!first.length) return { out };
  const r1 = await one(first, 0);
  if (r1.err) return { err: r1.err, out };
  const again = [];
  first.forEach((b, i) => {
    const items = r1.got[i];
    const g = items ? pickItems(items, isbnsOf(b.id, isbnMap), b) : null;
    if (g) out.push([b.id, { at: now, r: { 0: g } }]);
    else if (items && gbKeywords(b).length > 1) again.push(b);
    else if (items) out.push([b.id, { at: now - CALL_KEEP + 7 * 86400000, r: {} }]);     // 못 찾음: 7일 뒤 다시
  });
  if (again.length) {
    const r2 = await one(again, 1);
    again.forEach((b, i) => {
      const items = r2.got && r2.got[i];
      const g = items ? pickItems(items, isbnsOf(b.id, isbnMap), b) : null;
      out.push([b.id, g ? { at: now, r: { 0: g } } : { at: now - CALL_KEEP + 7 * 86400000, r: {} }]);
    });
  }
  return { out };
}
function callLine(li, g) {
  return { lib: LIB_SHORT[li], cn: g.cn.join(' · ') + (g.more ? ' 외 ' + g.more : '') + (g.sure ? '' : ' ?'), st: g.st,
    stStyle: 'font-size: 12px; font-weight: 700; color: ' + (g.st === '대출 가능' ? '#0F766E' : g.st ? '#B45309' : '#8A9590') };
}
// 설정 화면 '도서관 연결 점검' (앱 버전마다 한 번은 저절로도 실행 → 시트 '도서관점검'에 원문이 남음)
// 설정 '도서관 연결 점검' (앱 판이 바뀌면 한 번 저절로) — 강북 API를 인증키 이름 두 가지로 시험
const PROBE_VER = 'p4';
async function libDiag(post, ask) {
  const vs = gbVariants();
  const reqs = vs.map((v) => gbReq('Rosie', 20, v));
  const res = await post(reqs, !GBK);                    // 임시 키가 든 주소는 시트 기록에 안 남김
  if (!res || !Array.isArray(res.res)) return '시트 코드가 아직 예전 판이에요 (새 코드로 바꾸고 배포 관리 → 새 버전)';
  try { localStorage.setItem('jamsu.probe', PROBE_VER); } catch (e) { /* 무시 */ }
  const parts = res.res.map((x, i) => {
    const nm = { temp: '임시 키', ServiceKey: '포털 키(ServiceKey)', serviceKey: '포털 키(serviceKey)' }[vs[i]];
    if (x.error) return nm + ': ' + (x.error === '허용 안 된 요청' ? '시트 코드 예전 판' : x.error);
    const p = x.ok ? parseGb(x.text) : null;
    if (!p) return nm + ': 응답 ' + x.status;
    if (p.code && p.code !== '00') return nm + ': 오류 ' + p.code + ' ' + p.msg;
    return nm + ': 성공 ' + p.items.length + '건' + (p.items[0] ? ' (' + p.items[0].cn + ' · ' + stText(p.items[0].st) + ')' : '');
  });
  // 되는 키 중 첫 번째를 기억
  const okI = res.res.findIndex((x) => { const p = x.ok ? parseGb(x.text) : null; return p && (!p.code || p.code === '00'); });
  if (okI >= 0) { try { localStorage.setItem('jamsu.gbk', vs[okI]); } catch (e) { /* 무시 */ } }
  let nl = '';
  try { const r = await ask('9788954926379'); nl = r && r.info && r.info.t ? '찾음(' + r.info.t + ')' : r && r.nokey ? '키 없음' : '못 찾음'; } catch (e) { nl = '오류'; }
  return ['강북 ' + parts.join(' / '), 'ISBN 서지: ' + nl, '월계·장위: 집 컴퓨터에서 모으는 방식으로 준비 중'].join(' · ');
}
async function autoProbe(post, ask) {
  let v = '';
  try { v = localStorage.getItem('jamsu.probe') || ''; } catch (e) { return; }
  if (v === PROBE_VER) return;
  try { await libDiag(post, ask); } catch (e) { /* 다음에 */ }
}

// ---- 엑셀(.xlsx) 파일을 폰에서 바로 만들기 (압축 없는 zip + 시트 XML)
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u) { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC_T[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const enc = new TextEncoder(), parts = [], cen = [];
  let off = 0;
  const le = (n, b) => { const a = new Uint8Array(b); for (let i = 0; i < b; i++) a[i] = (n >>> (8 * i)) & 0xFF; return a; };
  files.forEach((f) => {
    const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
    const head = [le(0x04034b50, 4), le(20, 2), le(0x0800, 2), le(0, 2), le(0, 2), le(0x21, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(name.length, 2), le(0, 2), name];
    cen.push([le(0x02014b50, 4), le(20, 2), le(20, 2), le(0x0800, 2), le(0, 2), le(0, 2), le(0x21, 2), le(crc, 4), le(data.length, 4), le(data.length, 4),
      le(name.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4), name]);
    head.concat([data]).forEach((p) => { parts.push(p); off += p.length; });
  });
  let csize = 0;
  cen.forEach((c) => c.forEach((p) => { parts.push(p); csize += p.length; }));
  parts.push(le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(csize, 4), le(off, 4), le(0, 2));
  return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function xesc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''); }
function colName(i) { let s = ''; i += 1; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
function sheetXml(rows, widths) {
  const body = rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => {
    const ref = colName(ci) + (ri + 1), st = ri === 0 ? ' s="1"' : '';
    if (v === '' || v == null) return ri === 0 ? '<c r="' + ref + '"' + st + '/>' : '';
    if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>';
    return '<c r="' + ref + '" t="inlineStr"' + st + '><is><t xml:space="preserve">' + xesc(v) + '</t></is></c>';
  }).join('') + '</row>').join('');
  const cols = widths ? '<cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols>' : '';
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
    cols + '<sheetData>' + body + '</sheetData></worksheet>';
}
function makeXlsx(sheets) {
  const NS = 'http://schemas.openxmlformats.org';
  const files = [
    { name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="' + NS + '/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      sheets.map((s, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '</Types>' },
    { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="' + NS + '/package/2006/relationships"><Relationship Id="rId1" Type="' + NS + '/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
    { name: 'xl/workbook.xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="' + NS + '/spreadsheetml/2006/main" xmlns:r="' + NS + '/officeDocument/2006/relationships"><sheets>' +
      sheets.map((s, i) => '<sheet name="' + xesc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>' },
    { name: 'xl/_rels/workbook.xml.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="' + NS + '/package/2006/relationships">' +
      sheets.map((s, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + NS + '/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') +
      '<Relationship Id="rId' + (sheets.length + 1) + '" Type="' + NS + '/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
    { name: 'xl/styles.xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="' + NS + '/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE6F2EF"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>' },
  ];
  sheets.forEach((s, i) => files.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', data: sheetXml(s.rows, s.widths) }));
  return zipStore(files);
}

// 앱 기록 → 엑셀 (읽은 기록 · 시간 기록 · 월별 요약 · 레벨별 월별 · 책별 · 나눠 읽은 쪽수)
function exportWorkbook(L) {
  const s = L.state, langName = (b) => (b.lang === 'en' ? '영어' : '한글');
  const reads = [];
  Object.keys(s.reads).forEach((id) => {
    const b = L.book(id); if (!b) return;
    s.reads[id].forEach((d, i) => reads.push({ d, b, n: i + 1 }));
  });
  reads.sort((x, y) => cmp(x.d, y.d) || cmp(x.b.t, y.b.t));
  const r1 = [['날짜', '언어', '제목', '레벨', '쪽수', '몇 번째', '어디 책']].concat(reads.map((x) =>
    [x.d, langName(x.b), x.b.t, x.b.lv || '', L.pages(x.b) || '', x.n, L.placeOf(x.b.id).join(', ')]));
  const mins = s.entries.filter((e) => !e.src).sort((a, b) => cmp(a.date, b.date) || cmp(a.time, b.time));
  const r2 = [['날짜', '항목', '분', '레벨', '시각']].concat(mins.map((e) => [e.date, (ACTS.find((a) => a.key === e.key) || {}).name || e.key, e.min, e.level || '', e.time || '']));
  const mon = {};
  const M = (k) => mon[k] || (mon[k] = { ko: 0, kp: 0, en: 0, ep: 0, min: {} });
  // 쪽수는 읽은 날마다 (나눠 읽은 쪽수 포함) · 횟수는 다 읽은 날에 — 앱 통계와 같게
  L.pageInfo(s).ev.forEach((e) => {
    const b = L.book(e.id); if (!b) return;
    const m = M(e.d.slice(0, 7));
    if (b.lang === 'en') { m.ep += e.pg; if (e.done) m.en++; } else { m.kp += e.pg; if (e.done) m.ko++; }
  });
  mins.forEach((e) => { const m = M(e.date.slice(0, 7)); m.min[e.key] = (m.min[e.key] || 0) + e.min; });
  const r3 = [['월', '한책 쪽수', '영책 쪽수'].concat(ACTS.map((a) => a.name + ' (분)'))].concat(Object.keys(mon).sort().map((k) => {
    const m = mon[k]; return [k, m.kp, m.ep].concat(ACTS.map((a) => m.min[a.key] || 0));
  }));
  const r4 = [['제목', '언어', '레벨', '쪽수', '읽은 횟수', '처음 읽은 날', '마지막 읽은 날', '우리집 책', '어디 책']].concat(Object.keys(s.reads).map((id) => {
    const b = L.book(id), d = s.reads[id]; if (!b || !d.length) return null;
    return [b.t, langName(b), b.lv || '', L.pages(b) || '', d.length, d[0], d[d.length - 1], s.home[id] ? 'O' : '', L.placeOf(id).join(', ')];
  }).filter(Boolean).sort((x, y) => cmp(y[6], x[6])));
  // 나눠 읽은 쪽수 (날마다 · 그만 읽기 포함)
  const pe = {}; L.pageInfo(s).ev.forEach((e) => { if (e.part) pe[e.part.id] = e; });
  const r6 = [['날짜', '언어', '제목', '레벨', '읽은 쪽수', '몇 쪽부터', '몇 쪽까지', '책 쪽수', '비고']].concat((s.parts || []).slice()
    .sort((x, y) => cmp(x.d, y.d) || cmp(x.t || '', y.t || ''))
    .map((p) => { const b = L.book(p.b); if (!b) return null; const e = pe[p.id];
      return [p.d, langName(b), b.t, b.lv || '', p.stop ? '' : p.pg, e ? e.at - p.pg + 1 : '', e ? e.at : '', L.pages(b) || '', p.stop ? '그만 읽기' : '']; })
    .filter(Boolean));
  const r5 = [];
  [['en', '영어'], ['ko', '한글']].forEach(([lg, ln]) => {
    const T = L.levelStats(lg, s);
    if (!T.months.length) return;
    [['p', '쪽수'], ['b', '권수(다시 읽은 것도 1권씩)']].forEach(([k, kn]) => {
      const val = (c) => (!c ? 0 : k === 'p' ? c.p : c.n);
      if (r5.length) r5.push([]);
      r5.push([ln + ' ' + kn].concat(T.levels).concat(['합계']));
      T.months.forEach((mo) => r5.push([mo].concat(T.levels.map((lv) => val(T.grid[mo][lv]))).concat([val(T.rowT[mo])])));
      r5.push(['합계'].concat(T.levels.map((lv) => val(T.colT[lv]))).concat([val(T.all)]));
    });
  });
  return makeXlsx([
    { name: '읽은 기록', rows: r1, widths: [12, 6, 40, 7, 7, 8, 40] },
    { name: '시간 기록', rows: r2, widths: [12, 14, 7, 7, 7] },
    { name: '월별 요약', rows: r3, widths: [9, 11, 11, 10, 10, 10, 10, 10] },
    { name: '레벨별 월별', rows: r5.length ? r5 : [['기록 없음']], widths: [20, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8] },
    { name: '책별', rows: r4, widths: [40, 6, 7, 7, 9, 13, 13, 9, 40] },
    { name: '나눠 읽은 쪽수', rows: r6, widths: [12, 6, 40, 7, 9, 9, 9, 8, 10] },
  ]);
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

// ---- 시작: 설정 확인 → 잠수네 자료 풀기 → 기록 불러오기 → 화면
const CFG_KEY = 'jamsu.cfg.v1';
const ROOT = document.getElementById('app');

function readCfg() {
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem(CFG_KEY) || '{}') || {}; } catch (e) { cfg = {}; }
  if (location.hash.length > 3) {
    const q = new URLSearchParams(location.hash.slice(1));
    ['k', 'd', 'u'].forEach((x) => { if (q.get(x)) cfg[x === 'u' ? 'api' : x] = q.get(x).trim(); });
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) { /* 무시 */ }
    history.replaceState(null, '', location.pathname + location.search);   // 주소창에 비밀값이 남지 않게
  }
  return cfg;
}
function saveCfg(cfg) { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }

function screen(html) { ROOT.innerHTML = '<div class="pane">' + html + '</div>'; return ROOT.firstChild; }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function b64u(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
  const bin = atob(s), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
async function loadDb(key, onStep) {
  onStep('잠수네 책 자료를 받는 중…');
  const r = await fetch('data/db.enc?v=' + DB_VERSION);
  if (!r.ok) throw new Error('자료 파일을 받지 못했어요 (' + r.status + ')');
  const buf = new Uint8Array(await r.arrayBuffer());
  if (String.fromCharCode(...buf.slice(0, 4)) !== 'JSU1') throw new Error('자료 파일 형식이 달라요');
  onStep('자료를 푸는 중…');
  const k = await crypto.subtle.importKey('raw', b64u(key), 'AES-GCM', false, ['decrypt']);
  let plain;
  try { plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(4, 16), additionalData: new TextEncoder().encode('jamsu') }, k, buf.slice(16)); }
  catch (e) { throw new Error('설치 링크의 열쇠가 맞지 않아요. 가족 설치 링크로 다시 열어 주세요.'); }
  const text = await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return JSON.parse(text);
}

async function shareLink(cfg) {
  const url = location.origin + location.pathname + '#k=' + encodeURIComponent(cfg.k) + '&d=' + encodeURIComponent(cfg.d) + '&u=' + encodeURIComponent(cfg.api);
  if (navigator.share) {
    try { await navigator.share({ title: '우리집 독서기록 설치 링크', text: '열어서 홈 화면에 추가해 주세요 (가족만 보기)', url }); return 'share'; }
    catch (e) { if (e.name === 'AbortError') return 'share'; }
  }
  try { await navigator.clipboard.writeText(url); return 'copy'; } catch (e) { return false; }
}

// 처음 설치: 설치 코드(비밀키:열쇠) + 구글 시트 웹 앱 주소
function askSetup(cfg) {
  return new Promise((resolve) => {
    const needCode = !cfg.k || !cfg.d;
    const el = screen('<h1>우리집 독서기록 설치</h1>' +
      (needCode ? '<p>받은 <b>설치 코드</b>를 붙여 넣어 주세요.<br><span class="sub">가족은 이 화면 대신 \'가족 설치 링크\'를 누르면 바로 열려요</span></p>' +
        '<input id="code" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="설치 코드">' : '') +
      '<p>구글 시트의 <b>웹 앱 주소</b>를 붙여 넣어 주세요.<br><span class="sub">https://script.google.com/macros/s/…/exec 모양이에요</span></p>' +
      '<input id="api" type="url" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(cfg.api || '') + '">' +
      '<button id="go">연결하기</button><p id="msg" class="sub"></p>');
    const msg = el.querySelector('#msg'), btn = el.querySelector('#go');
    btn.onclick = async () => {
      const next = Object.assign({}, cfg);
      if (needCode) {
        const m = /^\s*([\w-]{16,64}):([\w-]{43})\s*$/.exec(el.querySelector('#code').value);
        if (!m) { msg.textContent = '설치 코드 모양이 달라요. 받은 코드를 통째로 붙여 넣어 주세요.'; return; }
        next.k = m[1]; next.d = m[2];
      }
      const api = el.querySelector('#api').value.trim();
      if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(api)) { msg.textContent = '주소 모양이 달라요. 끝이 /exec 인 웹 앱 주소를 넣어 주세요.'; return; }
      next.api = api;
      btn.disabled = true; msg.textContent = '연결해 보는 중…';
      Sync.cfg = next;
      try { await Sync.post({ a: 'ping' }); Object.assign(cfg, next); saveCfg(cfg); resolve(cfg); }
      catch (e) { msg.textContent = '연결이 안 돼요 (' + e.message + '). 인터넷과, 웹 앱을 배포할 때 \'액세스: 모든 사용자\'로 했는지 확인해 주세요.'; btn.disabled = false; }
    };
  });
}

async function boot() {
  const cfg = readCfg();
  if (!cfg.k || !cfg.d || !cfg.api) await askSetup(cfg);
  Sync.cfg = cfg;
  const step = (t) => screen('<div class="boot">' + esc(t) + '</div>');
  let D;
  try { D = await loadDb(cfg.d, step); }
  catch (e) {
    const el = screen('<h1>자료를 열지 못했어요</h1><p>' + esc(e.message) + '</p><button id="re">다시 시도</button><button id="ch" class="ghost">설치 코드 다시 넣기</button>');
    el.querySelector('#re').onclick = () => location.reload();
    el.querySelector('#ch').onclick = () => { delete cfg.k; delete cfg.d; saveCfg(cfg); location.reload(); };
    return;
  }
  initData(D);
  if (!Sync.restore()) {
    step('우리집 기록을 불러오는 중… (처음 한 번은 조금 걸려요)');
    try {
      const res = await Sync.post({ a: 'load' });
      Object.assign(Sync, { srv: rowsToSrv(res.data || {}), rev: res.rev, sheetId: res.sheetId, lastOk: Date.now(), lastLoad: Date.now() });
      Sync.save();
      Sync.runMigrations();
    } catch (e) {
      const el = screen('<h1>기록을 불러오지 못했어요</h1><p>' + esc(e.message) + '</p><button id="re">다시 시도</button><button id="ch" class="ghost">웹 앱 주소 다시 넣기</button>');
      el.querySelector('#re').onclick = () => location.reload();
      el.querySelector('#ch').onclick = () => { delete cfg.api; saveCfg(cfg); location.reload(); };
      return;
    }
  }
  const api = {
    status: () => Sync.status(),
    syncNow: () => Sync.load().catch(() => {}),
    copyLink: () => shareLink(cfg),
    xlsx: () => new Promise((ok, no) => setTimeout(() => { try { downloadBlob(exportWorkbook(logic), '우리집_독서기록_' + TODAY.replace(/-/g, '') + '.xlsx'); ok(); } catch (e) { no(e); } }, 30)),
    camera: (el, onCode, onMsg) => Scanner.attach(el, onCode, onMsg),
    camTap: (e) => Scanner.refocus(e),
    findIsbn: (isbn, st) => findIsbn(isbn, st, (i) => Sync.post({ a: 'isbn', isbn: i })),
    libPost: (reqs, log) => Sync.post({ a: 'lib', reqs, log: !!log }),
    isbnAsk: (i) => Sync.post({ a: 'isbn', isbn: i }),
  };
  let toastTimer = null;
  // 폰의 뒤로가기 (12/12): 창(바코드 찍기·책 정보·쪽수 넣기 등)이 열려 있으면 주소 기록에 한 칸을 걸어 두고,
  //  뒤로가기가 그 칸을 빼면 앱을 나가는 대신 맨 위 창 하나를 닫음. 버튼으로 닫으면 걸어 둔 칸을 우리가 치움
  const Back = {
    armed: false, skip: 0,
    sync(st) {
      const open = !!st.sheet;
      if (open && !this.armed && !this.skip) { try { history.pushState({ jamsuBack: 1 }, ''); this.armed = true; } catch (e) { /* 무시 */ } }
      else if (!open && this.armed) { this.armed = false; this.skip += 1; history.back(); }
    },
    pop() {
      if (this.skip) { this.skip -= 1; this.sync(logic.state); return; }
      this.armed = false;
      logic.backClose();
      this.sync(logic.state);
    },
  };
  window.addEventListener('popstate', () => Back.pop());
  const logic = new Component({
    api, init: srvToState(Sync.srv),
    onChange: (prev, next) => {
      if (logic.props.redraw) logic.props.redraw();
      Sync.watch(prev, next);
      if (next.toast && next.toast !== prev.toast) {
        clearTimeout(toastTimer);
        const t = next.toast;
        toastTimer = setTimeout(() => { if (logic.state.toast === t) logic.setState({ toast: null }); }, t.long ? 15000 : t.snap ? 7000 : 4500);
      }
      if (prev.sheet === 'scan' && next.sheet !== 'scan') Scanner.stop();
      if (!!prev.sheet !== !!next.sheet) Back.sync(next);
    },
  });
  Sync.logic = logic;
  // 바코드 카메라 점검 기록 → 시트 '설정'에 폰마다 한 줄 (camdiag-기기표시)
  Scanner.onDiag = (txt) => Sync.putSetting('camdiag-' + deviceTag(), txt);
  // 가족이 한 번 골라 준 바코드(상품 바코드 포함)는 한 번만 읽혀도 받아들임
  Scanner.known = (c) => !!((Sync.logic && Sync.logic.state.isbnMap) || {})[c];
  ROOT.innerHTML = '';
  render(h(App, { logic }), ROOT);
  // 도서관 연결 점검: 앱이 바뀐 뒤 한 번 저절로 (시트 '도서관점검'에 원문이 남아 화면 구조를 확인할 수 있음)
  setTimeout(() => { if (navigator.onLine !== false) autoProbe(api.libPost, api.isbnAsk); }, 8000);
  if (Sync.queue.length) Sync.flush();
  if (Date.now() - Sync.lastLoad > 15000) Sync.load().catch(() => {});      // 받아 온 뒤 기록 가져오기도 확인
  else Sync.runImport();                                                    // 방금 받은 시트면 바로
  
  let today = TODAY;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { Sync.check(); return; }
    const now = isoToday();
    if (now !== today) { const was = today; today = now; TODAY = now; if (logic.state.dayISO === was) logic.setState({ dayISO: now }); }
    if (Date.now() - Sync.lastLoad > 60000) Sync.load().catch(() => {}); else Sync.flush();
  });
  window.addEventListener('online', () => Sync.flush());
  window.addEventListener('pagehide', () => Sync.check());
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
function deviceTag() {
  try { let t = localStorage.getItem('jamsu.dev'); if (!t) { t = Math.random().toString(36).slice(2, 6); localStorage.setItem('jamsu.dev', t); } return t; } catch (e) { return 'x'; }
}
boot().catch((e) => screen('<h1>문제가 생겼어요</h1><p>' + esc(e.message) + '</p><button onclick="location.reload()">다시 시도</button>'));
