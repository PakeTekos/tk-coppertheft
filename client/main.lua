local QBCore = exports['qb-core']:GetCoreObject()

local isOpen = false

local function toggleInterface()
	isOpen = not isOpen
	SetNuiFocus(isOpen, isOpen)
	SendNUIMessage({
		app = GetCurrentResourceName(),
		action = isOpen and "open" or "close",
	})
end

CreateThread(function()
	exports['qb-target']:AddTargetModel(Config.CopperProps, {
		options = {
			{
				type = "client",
				event = "tk-coppertheft:client:stealCopper",
				icon = "fas fa-bolt",
				label = "Steal Copper",
				item = "wire_cutter",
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

	-- Progress Bar
	QBCore.Functions.Progressbar("steal_copper", "Stealing Copper...", 5000, false, true, {
		disableMovement = true,
		disableCarMovement = true,
		disableMouse = false,
		disableCombat = true,
	}, {}, {}, {}, function() -- Done
		ClearPedTasks(ped)
		QBCore.Functions.Notify("Copper stolen!", "success")
	end, function() -- Cancel
		ClearPedTasks(ped)
		QBCore.Functions.Notify("Cancelled", "error")
	end)
end)

-------------
--- DEBUG ---
-------------

RegisterCommand('coppertheft', function()
	toggleInterface()
end, false)
