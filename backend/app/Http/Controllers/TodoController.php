<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;

class TodoController extends Controller
{
    //Index tujuannya mengambil semua data dengan method GET
    public function index()
    {
        //Mengambil data dari yang terbaru
        $todos = Todo::orderBy('created_at', 'desc')->get();
        return response()->json($todos);
    }

    //Store tujuannya untuk menambahkan data dengan method POST
    public function store(Request $request)
    {
        //Validasi input
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'nullable' => 'nullable|string'
        ]);

        //Menyimpan di database
        $todo = Todo::create($validated);

        return response()->json($todo, 201);
    }

    /**
     * Display the specified resource.
     */

    //Menampilkan data dengan method GET
    public function show(string $id)
    {
        $todo = Todo::findOrFail($id);
        return response()->json($todo);
    }

    /**
     * Update the specified resource in storage.
     */

    //Edit data todo dengan method PUT
    public function update(Request $request, string $id)
    {
        $todo = Todo::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_completed' => 'boolean'
        ]);

        $todo->update($validated);

        return response()->json($todo);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $todo = Todo::findOrFail($id);
        $todo->delete();

        return response()->json(['message' => 'Todo deleted successfully']);
    }
}
