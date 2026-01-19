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
				label = "Steal Copper",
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

	-- Progress Bar
	QBCore.Functions.Progressbar("steal_copper", "Stealing Copper...", 5000, false, true, {
		disableMovement = true,
		disableCarMovement = true,
		disableMouse = false,
		disableCombat = true,
	}, {}, {}, {}, function() -- Done
		isStealing = false
		ClearPedTasks(ped)
		if not DoesEntityExist(data.entity) then return end
		QBCore.Functions.TriggerCallback('tk-coppertheft:server:canSteal', function(result)
			if result then
				if alreadySteledEntities[tostring(GetEntityCoords(data.entity))] then return end
				alreadySteledEntities[tostring(GetEntityCoords(data.entity))] = true
				TriggerServerEvent("tk-coppertheft:server:stealCopper", {
					coords = GetEntityCoords(data.entity),
					model = GetEntityModel(data.entity)
				})
				lastSteal = GetGameTimer()
			end
		end)
	end, function() -- Cancel
		isStealing = false
		ClearPedTasks(ped)
	end)
end)

-------------
--- DEBUG ---
-------------

local isOpen = false

local function toggleInterface()
	isOpen = not isOpen
	SetNuiFocus(isOpen, isOpen)
	SendNUIMessage({
		app = GetCurrentResourceName(),
		action = isOpen and "open" or "close",
	})
end

RegisterCommand('coppertheft', function()
	toggleInterface()
end, false)
