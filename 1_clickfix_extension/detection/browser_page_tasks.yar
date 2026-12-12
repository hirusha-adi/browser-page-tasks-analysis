rule BrowserPageTasks_PS_Loader_Chain
{
    meta:
        description = "PowerShell stages 2-4 of the Browser Page Tasks extension installer"
        date = "2026-12-09"
    strings:
        $h1 = "X-Install-Session" ascii wide
        $h2 = "X-Install-Completion" ascii wide
        $p1 = "BrowserRuntime" ascii wide
        $p2 = "install-recovery.psm1" ascii wide
        $p3 = "'AB-' + [guid]::NewGuid()" ascii wide
        $e1 = "INSTALL_FAILED: " ascii wide
        $l1 = "ChromeLiteV2Native" ascii wide
        $l2 = "loadUnpacked" ascii wide
        $l3 = "devMode" ascii wide
        $r1 = "Install-ExtensionRecoveryTask" ascii wide
        $r2 = "'Browser Runtime ' + $InstallId" ascii wide
        $r3 = "check-extension.ps1" ascii wide
    condition:
        filesize < 200KB and (
            ($h1 and $e1 and ($p1 or $p3)) or
            ($l1 and $l2 and $l3) or
            ($r1 and ($r2 or $r3)) or
            ($h1 and $h2 and $p2)
        )
}

rule BrowserPageTasks_Extension_Manifest
{
    meta:
        description = "Manifest/rules of the Browser Page Tasks malicious Chrome extension"
        date = "2026-12-09"
    strings:
        $m1 = "\"Browser Page Tasks\"" ascii
        $m2 = "Runs browser page scenarios and commands." ascii
        $m3 = "strip_page_csp" ascii
        $m4 = "main-world-bridge.js" ascii
        $m5 = "content-loader.js" ascii
        $c1 = "content-security-policy" ascii nocase
        $c2 = "\"operation\": \"remove\"" ascii
        $b1 = "telegram_channel_urls" ascii
        $b2 = "/e/bundle.json" ascii
    condition:
        filesize < 50KB and (
            ($m1 and $m2) or
            ($m3 and $m4 and $m5) or
            ($b1 and $b2) or
            ($c1 and $c2 and $m3)
        )
}

rule BrowserPageTasks_Extension_Obfuscated_JS
{
    meta:
        description = "Obfuscated service-worker.js / content-loader.js (message types in the encoded string array)"
        date = "2026-12-09"
    strings:
        $obf = /_0x[0-9a-f]{4,6}\['push'\]\(_0x[0-9a-f]{4,6}\['shift'\]\(\)\)/
        $t_run_scenario = "'uLvox1nd" ascii
        $t_banner_click = "'qKfotKvs" ascii
        $t_page_ready = "'uefhrv9s" ascii
        $t_trigger_refresh = "'vfjjr0Df" ascii
        $t_global_result = "'r0XpqKfm" ascii
    condition:
        filesize < 1MB and $obf and 3 of ($t_*)
}
