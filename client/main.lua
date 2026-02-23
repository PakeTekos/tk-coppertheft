local QBCore = exports['qb-core']:GetCoreObject()

local lastSteal = Config.Cooldown
local isStealing = false
local alreadySteledEntities = {}

local function canSteal(entity)
	local coords = GetEntityCoords(entity)
	if alreadySteledEntities[tostring(coords)] then
		return false
	end
	if isStealing then
		return false
	end
	if GetGameTimer() - lastSteal < Config.Cooldown then
		return false
	end
	return true
end

CreateThread(function()
	exports['qb-target']:AddTargetModel(Config.CopperProps, {
		options = {
			{
				type = "client",
				event = "tk-coppertheft:client:stealCopper",
				icon = "fas fa-bolt",
				label = "Voler du cuivre",
				item = Config.HarvestItem,
				canInteract = canSteal,
			},
		},
		distance = 2.5,
	})
end)

RegisterNetEvent('tk-coppertheft:client:stealCopper', function(data)
    local ped = PlayerPedId()
    if data and data.entity then
        TaskTurnPedToFaceEntity(ped, data.entity, 1000)
        Wait(1000)
    end
    local dict = Config.CopperAnimation.dict
    local clip = Config.CopperAnimation.clip

    -- Request Anim Dict
    RequestAnimDict(dict)
    while not HasAnimDictLoaded(dict) do Wait(0) end

    -- Play Animation
    TaskPlayAnim(ped, dict, clip, 8.0, 8.0, -1, 1, 0, false, false, false)

    isStealing = true

    -- Open NUI Mini-game
    SetNuiFocus(true, true)
    SendNUIMessage({
        app = 'tk-coppertheft',
        action = "open"
    })

    -- Handle the result via callback
    RegisterNUICallback('close', function(nuiData, cb)
        SetNuiFocus(false, false)
        isStealing = false
        ClearPedTasks(ped)
        SendNUIMessage({
            app = 'tk-coppertheft',
            action = "close"
        })
        
        if nuiData.success then
            if not data or not DoesEntityExist(data.entity) then 
                cb('ok')
                return 
            end

            QBCore.Functions.TriggerCallback('tk-coppertheft:server:canSteal', function(result)
                if result then
                    local coords = GetEntityCoords(data.entity)
                    if alreadySteledEntities[tostring(coords)] then 
                        cb('ok')
                        return 
                    end
                    
                    alreadySteledEntities[tostring(coords)] = true
                    TriggerServerEvent("tk-coppertheft:server:stealCopper", {
                        coords = coords,
                        model = GetEntityModel(data.entity)
                    })
                    lastSteal = GetGameTimer()
                end
            end)
        else
            if data and DoesEntityExist(data.entity) then
                local coords = GetEntityCoords(data.entity)
                TriggerServerEvent('police:triggerDispatch', coords, 'theft')
            end
        end
        cb('ok')
    end)
end)

AddEventHandler('onResourceStop', function(resource)
    if resource == GetCurrentResourceName() then
        SetNuiFocus(false, false)
        SendNUIMessage({
            app = 'tk-coppertheft',
            action = "close"
        })
        ClearPedTasks(PlayerPedId())
        exports['qb-target']:RemoveTargetModel(Config.CopperProps)
    end
end)
