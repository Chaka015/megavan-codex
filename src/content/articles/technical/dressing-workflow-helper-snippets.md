---
title: "Dressing workflow: Helper snippets"
type: "tdd"
canon: "Canon"
summary: "Free memory in GiB:   import ctypes   class M(ctypes.Structure):      ..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character dressing workflow]]", "order": 500, "updated": "2026-12-21"}
related: ["Character dressing workflow"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8/edit"
---
Free memory in GiB:  
`import ctypes`  
`class M(ctypes.Structure):`  
    `_fields_=[('l',ctypes.c_ulong),('ml',ctypes.c_ulong),('tp',ctypes.c_ulonglong),('ap',ctypes.c_ulonglong),('tpf',ctypes.c_ulonglong),('apf',ctypes.c_ulonglong),('tv',ctypes.c_ulonglong),('av',ctypes.c_ulonglong),('ae',ctypes.c_ulonglong)]`  
`m=M(); m.l=ctypes.sizeof(M)`  
`ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))`  
`round(m.ap/2**30,2)`

Save everything: unreal.EditorLoadingAndSavingUtils.save\_dirty\_packages(True, True); status bar then reads "All Saved".
